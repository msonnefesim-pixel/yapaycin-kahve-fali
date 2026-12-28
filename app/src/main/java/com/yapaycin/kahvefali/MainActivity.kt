package com.yapaycin.kahvefali

import android.annotation.SuppressLint
import android.app.DownloadManager
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.URLUtil
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.content.FileProvider
import java.io.File
import java.io.FileOutputStream

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = false
        webView.addJavascriptInterface(ShareBridge(), "YaPaYCiNNative")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val target = request.url
                if (target.host == "msonnefesim-pixel.github.io" &&
                    (target.path ?: "").startsWith("/yapaycin-kahve-fali")
                ) return false
                startActivity(Intent(Intent.ACTION_VIEW, target))
                return true
            }
        }
        webView.setDownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            val request = DownloadManager.Request(Uri.parse(url))
                .setMimeType(mimeType)
                .addRequestHeader("User-Agent", userAgent)
                .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                .setDestinationInExternalPublicDir(
                    Environment.DIRECTORY_DOWNLOADS,
                    URLUtil.guessFileName(url, contentDisposition, mimeType)
                )
            (getSystemService(DOWNLOAD_SERVICE) as DownloadManager).enqueue(request)
            Toast.makeText(this, "Dosyan indiriliyor.", Toast.LENGTH_SHORT).show()
        }
        setContentView(webView)
        webView.loadUrl("https://msonnefesim-pixel.github.io/yapaycin-kahve-fali/")
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (::webView.isInitialized && webView.canGoBack()) webView.goBack() else finish()
            }
        })
    }

    inner class ShareBridge {
        @JavascriptInterface
        fun shareFortuneCard(base64: String, mimeType: String) {
            try {
                if (base64.length > 25000000) {
                    runOnUiThread { Toast.makeText(this@MainActivity, "Görsel çok büyük.", Toast.LENGTH_LONG).show() }
                    return
                }
                val safeMime = if (mimeType == "image/jpeg") "image/jpeg" else "image/png"
                val extension = if (safeMime == "image/jpeg") "jpg" else "png"
                val bytes = Base64.decode(base64, Base64.NO_WRAP)
                val file = File(cacheDir, "yapaycin-paylasim-karti-${System.currentTimeMillis()}.$extension")
                FileOutputStream(file).use { it.write(bytes) }
                val uri = FileProvider.getUriForFile(this@MainActivity, "${packageName}.fileprovider", file)
                val send = Intent(Intent.ACTION_SEND).apply {
                    type = safeMime
                    putExtra(Intent.EXTRA_STREAM, uri)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                runOnUiThread { startActivity(Intent.createChooser(send, "Kartını paylaş")) }
            } catch (_: Exception) {
                runOnUiThread { Toast.makeText(this@MainActivity, "Paylaşım kartı hazırlanamadı.", Toast.LENGTH_LONG).show() }
            }
        }
    }

    override fun onDestroy() {
        if (::webView.isInitialized) {
            webView.stopLoading()
            webView.destroy()
        }
        super.onDestroy()
    }
}
