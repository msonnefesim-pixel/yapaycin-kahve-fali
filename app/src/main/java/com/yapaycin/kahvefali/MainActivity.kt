package com.yapaycin.kahvefali

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.util.Base64
import java.io.File
import java.io.FileOutputStream
import androidx.core.content.FileProvider
import android.app.DownloadManager
import android.os.Environment
import android.webkit.URLUtil
import android.widget.Toast
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebResourceRequest
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var pendingCameraUri: Uri? = null

    private val imagePicker = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val data = result.data
        val uris = mutableListOf<Uri>()
        if (result.resultCode == RESULT_OK && data != null) {
            val clip = data.clipData
            if (clip != null) {
                for (index in 0 until clip.itemCount) {
                    clip.getItemAt(index).uri?.let { uris.add(it) }
                }
            } else {
                data.data?.let { uris.add(it) }
            }
        }
        filePathCallback?.onReceiveValue(if (uris.isEmpty()) null else uris.toTypedArray())
        filePathCallback = null
    }

    private fun launchImagePicker(allowMultiple: Boolean) {
        val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = "image/*"
            putExtra(Intent.EXTRA_ALLOW_MULTIPLE, allowMultiple)
        }
        imagePicker.launch(Intent.createChooser(intent, if (allowMultiple) "Fotoğrafları seç" else "Fotoğraf seç"))
    }

    private val cameraCapture = registerForActivityResult(ActivityResultContracts.TakePicture()) { success ->
        val result = if (success) pendingCameraUri?.let { arrayOf(it) } else null
        filePathCallback?.onReceiveValue(result)
        filePathCallback = null
        pendingCameraUri = null
    }

    private fun launchCameraCapture() {
        try {
            val photoFile = File.createTempFile("yapaycin-camera-", ".jpg", cacheDir)
            val photoUri = FileProvider.getUriForFile(this, "$packageName.fileprovider", photoFile)
            pendingCameraUri = photoUri
            cameraCapture.launch(photoUri)
        } catch (_: Exception) {
            filePathCallback?.onReceiveValue(null)
            filePathCallback = null
            pendingCameraUri = null
            Toast.makeText(this, "Kamera açılamadı. Tekrar deneyebilirsin.", Toast.LENGTH_LONG).show()
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = false
        webView.addJavascriptInterface(FortuneBridge(this), "YaPaYCiNNative")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val target = request.url
                if (target.host == "msonnefesim-pixel.github.io" && (target.path ?: "").startsWith("/yapaycin-kahve-fali")) return false
                startActivity(Intent(Intent.ACTION_VIEW, target))
                return true
            }
        }
        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                filePathCallback?.onReceiveValue(null)
                filePathCallback = callback
                if (params.isCaptureEnabled) {
                    launchCameraCapture()
                } else {
                    launchImagePicker(params.mode == FileChooserParams.MODE_OPEN_MULTIPLE)
                }
                return true
            }
        }
        webView.setDownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            val request = DownloadManager.Request(Uri.parse(url))
                .setMimeType(mimeType)
                .addRequestHeader("User-Agent", userAgent)
                .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                .setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, URLUtil.guessFileName(url, contentDisposition, mimeType))
            (getSystemService(DOWNLOAD_SERVICE) as DownloadManager).enqueue(request)
            Toast.makeText(this, "Fal kartın indiriliyor ☕", Toast.LENGTH_SHORT).show()
        }
        setContentView(webView)
        webView.loadUrl("https://msonnefesim-pixel.github.io/yapaycin-kahve-fali/")
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (::webView.isInitialized && webView.canGoBack()) webView.goBack() else finish()
            }
        })
    }

    inner class FortuneBridge(private val context: Context) {
        @JavascriptInterface
        fun getDeviceId(): String = Settings.Secure.getString(context.contentResolver, Settings.Secure.ANDROID_ID) ?: ""

        @JavascriptInterface
        fun shareFortuneCard(base64: String, mimeType: String) {
            try {
                if (base64.length > 25000000) {
                    this@MainActivity.runOnUiThread {
                        Toast.makeText(context, "Görsel çok büyük. Daha kısa bir bölüm paylaşmayı dene.", Toast.LENGTH_LONG).show()
                    }
                    return
                }
                val safeMime = if (mimeType == "image/jpeg") "image/jpeg" else "image/png"
                val extension = if (safeMime == "image/jpeg") "jpg" else "png"
                val bytes = Base64.decode(base64, Base64.NO_WRAP)
                val file = File(context.cacheDir, "yapaycin-fal-karti-${System.currentTimeMillis()}.$extension")
                FileOutputStream(file).use { it.write(bytes) }
                val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
                val send = Intent(Intent.ACTION_SEND).apply {
                    type = safeMime
                    putExtra(Intent.EXTRA_STREAM, uri)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                this@MainActivity.runOnUiThread {
                    try {
                        startActivity(Intent.createChooser(send, "Fal kartını paylaş"))
                    } catch (_: Exception) {
                        Toast.makeText(context, "Paylaşım menüsü açılamadı.", Toast.LENGTH_LONG).show()
                    }
                }
            } catch (_: Exception) {
                this@MainActivity.runOnUiThread {
                    Toast.makeText(context, "Fal kartı hazırlanamadı. Tekrar deneyebilirsin.", Toast.LENGTH_LONG).show()
                }
            }
        }


    }

    override fun onDestroy() {
        if (::webView.isInitialized) {
            filePathCallback?.onReceiveValue(null)
            webView.stopLoading()
            webView.destroy()
        }
        super.onDestroy()
    }
}
