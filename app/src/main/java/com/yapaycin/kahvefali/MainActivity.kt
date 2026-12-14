package com.yapaycin.kahvefali

import android.Manifest
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Base64
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddAPhoto
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Close
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.work.Data
import androidx.work.ExistingWorkPolicy
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.workDataOf
import coil.compose.AsyncImage
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.net.HttpURLConnection
import java.net.URL

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { YaPaYCiNApp() }
    }
}

private const val API_URL = "https://soft-salad-1050.msonnefesim.workers.dev"
private const val PREFS = "yapaycin_fortune"

private suspend fun submitFortune(context: Context, uris: List<Uri>): Pair<String, String> = withContext(Dispatchers.IO) {
    val images = JSONArray()
    uris.forEach { uri ->
        val original = context.contentResolver.openInputStream(uri)?.use { it.readBytes() }
            ?: throw IllegalStateException("Fotoğraf okunamadı.")
        val bitmap = BitmapFactory.decodeByteArray(original, 0, original.size)
            ?: throw IllegalStateException("Fotoğraf biçimi okunamadı.")
        val maxSide = 1600
        val scale = minOf(1f, maxSide.toFloat() / maxOf(bitmap.width, bitmap.height))
        val resized = if (scale < 1f) Bitmap.createScaledBitmap(bitmap, (bitmap.width * scale).toInt(), (bitmap.height * scale).toInt(), true) else bitmap
        val output = ByteArrayOutputStream()
        resized.compress(Bitmap.CompressFormat.JPEG, 82, output)
        if (resized !== bitmap) resized.recycle()
        bitmap.recycle()
        images.put(JSONObject().put("mimeType", "image/jpeg").put("data", Base64.encodeToString(output.toByteArray(), Base64.NO_WRAP)))
    }
    val payload = JSONObject().put("images", images).toString()
    val connection = (URL("$API_URL/jobs").openConnection() as HttpURLConnection).apply {
        requestMethod = "POST"
        connectTimeout = 30000
        readTimeout = 60000
        doOutput = true
        setRequestProperty("Content-Type", "application/json")
    }
    try {
        connection.outputStream.use { it.write(payload.toByteArray(Charsets.UTF_8)) }
        val code = connection.responseCode
        val stream = if (code in 200..299) connection.inputStream else connection.errorStream
        val response = stream?.bufferedReader()?.use { it.readText() } ?: "{}"
        val json = JSONObject(response)
        if (code !in 200..299) throw IllegalStateException(json.optString("error", "Fal işlemi başlatılamadı."))
        Pair(json.getString("jobId"), json.getString("accessToken"))
    } finally {
        connection.disconnect()
    }
}

@Composable
fun YaPaYCiNApp() {
    val context = androidx.compose.ui.platform.LocalContext.current
    val photos = remember { mutableStateListOf<Uri>() }
    val scope = rememberCoroutineScope()
    var message by remember { mutableStateOf("Fincanının 3 veya 4 fotoğrafını yükle.") }
    var busy by remember { mutableStateOf(false) }
    var savedReading by remember { mutableStateOf("") }
    var showReading by remember { mutableStateOf(false) }
    var activeTab by remember { mutableStateOf("home") }
    var historyItems by remember { mutableStateOf(listOf<JSONObject>()) }
    var selectedHistory by remember { mutableStateOf<JSONObject?>(null) }

    LaunchedEffect(Unit) {
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        savedReading = prefs.getString("fortune_reading", "") ?: ""
        val storedHistory = try { JSONArray(prefs.getString("fortune_history", "[]")) } catch (_: Exception) { JSONArray() }
        historyItems = (0 until storedHistory.length()).mapNotNull { storedHistory.optJSONObject(it) }
        if (savedReading.isNotBlank()) message = "Falın hazır. Güzel okumalar! ☕"
        else if (prefs.getString("fortune_job_id", null) != null) message = "Falın sunucuda hazırlanıyor. Uygulamayı kapatabilirsin."
    }

    val notificationPermission = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { }

    val singlePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { selected ->
        if (selected != null && photos.size < 4) {
            photos.add(selected)
            message = if (photos.size >= 3) "Harika! Falını hazırlayabilirsin." else "${photos.size} fotoğraf eklendi. En az 3 fotoğraf gerekli."
        }
    }
    val multiplePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetMultipleContents()) { selected ->
        val remaining = 4 - photos.size
        photos.addAll(selected.distinct().filterNot { it in photos }.take(remaining))
        message = when {
            selected.isEmpty() -> "Fotoğraf seçilmedi."
            photos.size >= 3 -> "Harika! Falını hazırlayabilirsin."
            else -> "${photos.size} fotoğraf eklendi. En az 3 fotoğraf gerekli."
        }
    }

    MaterialTheme(colorScheme = darkColorScheme(
        primary = Color(0xFFFFD36A),
        background = Color(0xFF160D2D),
        surface = Color(0xFF28164A)
    )) {
        Box(Modifier.fillMaxSize().background(
            Brush.verticalGradient(listOf(Color(0xFF100820), Color(0xFF32145A), Color(0xFF160D2D)))
        )) {
            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState())
                    .padding(start = 22.dp, top = 22.dp, end = 22.dp, bottom = 32.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(18.dp)
            ) {
                Spacer(Modifier.height(24.dp))
                Text("🧞", style = MaterialTheme.typography.displayLarge)
                Text("YaPaYCiN", style = MaterialTheme.typography.headlineLarge, color = Color(0xFFFFD36A))
                Text("KAHVE FALI", style = MaterialTheme.typography.titleMedium, color = Color.White)
                Text("Fincanını göster, hikâyeni YaPaYCiN anlatsın!", color = Color(0xFFE7DDF8))
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Button(onClick = { activeTab = "home"; selectedHistory = null }, modifier = Modifier.weight(1f), colors = ButtonDefaults.buttonColors(containerColor = if (activeTab == "home") Color(0xFFFFD36A) else Color(0xFF49316B), contentColor = if (activeTab == "home") Color(0xFF27163E) else Color.White)) { Text("☕ Fal Bak") }
                    Button(onClick = { activeTab = "history"; selectedHistory = null; val raw = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("fortune_history", "[]"); val arr = try { JSONArray(raw) } catch (_: Exception) { JSONArray() }; historyItems = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) } }, modifier = Modifier.weight(1f), colors = ButtonDefaults.buttonColors(containerColor = if (activeTab == "history") Color(0xFFFFD36A) else Color(0xFF49316B), contentColor = if (activeTab == "history") Color(0xFF27163E) else Color.White)) { Text("📜 Fal Geçmişim") }
                }
                if (activeTab == "home") {
                Card(colors = CardDefaults.cardColors(containerColor = Color(0xFF28164A))) {
                    Column(Modifier.padding(18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(Icons.Default.AddAPhoto, contentDescription = null, tint = Color(0xFFFFD36A), modifier = Modifier.size(38.dp))
                        Spacer(Modifier.height(8.dp))
                        Text("Fincan fotoğraflarını ekle", color = Color.White, style = MaterialTheme.typography.titleLarge)
                        Text("En az 3, en fazla 4 fotoğraf", color = Color(0xFFD8C9F0))
                        Spacer(Modifier.height(14.dp))
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Button(onClick = { if (photos.size < 4) singlePicker.launch("image/*") }, modifier = Modifier.weight(1f), enabled = photos.size < 4 && !busy) { Text("Tek tek ekle") }
                            OutlinedButton(onClick = { if (photos.size < 4) multiplePicker.launch("image/*") }, modifier = Modifier.weight(1f), enabled = photos.size < 4 && !busy) { Text("Çoklu ekle") }
                        }
                        if (photos.isNotEmpty()) {
                            Text("${photos.size}/4 fotoğraf seçildi • Silmek için ✕ işaretine dokun", color = Color(0xFFD8C9F0), style = MaterialTheme.typography.bodySmall)
                            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                photos.chunked(2).forEach { photoRow ->
                                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                        photoRow.forEach { uri ->
                                            Box(Modifier.weight(1f)) {
                                                AsyncImage(model = uri, contentDescription = "Kahve fincanı fotoğrafı", modifier = Modifier.fillMaxWidth().height(105.dp))
                                                IconButton(onClick = { photos.remove(uri) }, modifier = Modifier.align(Alignment.TopEnd).size(32.dp).background(Color(0xCC160D2D), RoundedCornerShape(50))) {
                                                    Icon(Icons.Default.Close, contentDescription = "Fotoğrafı sil", tint = Color.White)
                                                }
                                            }
                                        }
                                        if (photoRow.size == 1) Spacer(Modifier.weight(1f))
                                    }
                                }
                            }
                        }
                        Text(message, color = Color(0xFFFFD36A))
                    }
                }
                Button(
                    onClick = {
                        if (Build.VERSION.SDK_INT >= 33) notificationPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
                        scope.launch {
                            busy = true
                            message = "Fotoğrafların güvenli şekilde sunucuya aktarılıyor..."
                            try {
                                val (jobId, token) = submitFortune(context, photos.toList())
                                context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                                    .putString("fortune_job_id", jobId)
                                    .putString("fortune_job_token", token)
                                    .putString("fortune_status", "queued").apply()
                                val request = OneTimeWorkRequestBuilder<FortuneJobWorker>()
                                    .setInputData(workDataOf(FortuneJobWorker.KEY_JOB_ID to jobId, FortuneJobWorker.KEY_TOKEN to token))
                                    .build()
                                WorkManager.getInstance(context).enqueueUniqueWork("fortune-$jobId", ExistingWorkPolicy.REPLACE, request)
                                photos.clear()
                                message = "Falın sunucuda hazırlanıyor. Uygulamayı kapatabilirsin; hazır olunca bildirim gelecek. ☕"
                            } catch (error: Exception) {
                                message = error.message ?: "Bağlantı kurulamadı. Lütfen tekrar dene."
                            } finally { busy = false }
                        }
                    },
                    enabled = photos.size in 3..4 && !busy,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    if (busy) CircularProgressIndicator(modifier = Modifier.size(18.dp), strokeWidth = 2.dp)
                    else Icon(Icons.Default.AutoAwesome, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text(if (busy) "Gönderiliyor..." else "Falımı hazırla")
                }

                if (savedReading.isNotBlank()) {
                    OutlinedButton(onClick = { showReading = !showReading }, modifier = Modifier.fillMaxWidth()) {
                        Text(if (showReading) "Falımı gizle" else "Hazır falımı oku")
                    }
                    if (showReading) Text(savedReading, color = Color.White, style = MaterialTheme.typography.bodyLarge)
                }
                } else {
                    if (selectedHistory == null) {
                        Text("Fal Geçmişim", color = Color(0xFFFFD36A), style = MaterialTheme.typography.headlineSmall)
                        Text("Son 20 falın bu cihazda saklanır.", color = Color(0xFFD8C9F0))
                        if (historyItems.isEmpty()) Text("Henüz kayıtlı falın yok. İlk falını hazırladığında burada göreceksin. ☕", color = Color.White)
                        historyItems.forEach { item ->
                            val result = item.optJSONObject("result") ?: JSONObject()
                            val date = java.text.SimpleDateFormat("dd.MM.yyyy • HH:mm", java.util.Locale("tr", "TR")).format(java.util.Date(item.optLong("createdAt")))
                            Card(colors = CardDefaults.cardColors(containerColor = Color(0xFF28164A)), modifier = Modifier.fillMaxWidth()) {
                                Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Text("☕ $date", color = Color(0xFFFFD36A), style = MaterialTheme.typography.titleMedium)
                                    Text(result.optString("reading", "Fal yorumu"), color = Color.White, maxLines = 2)
                                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                        Button(onClick = { selectedHistory = item }, modifier = Modifier.weight(1f)) { Text("Falımı aç") }
                                        OutlinedButton(onClick = {
                                            val updated = historyItems.filterNot { it.optString("id") == item.optString("id") }
                                            historyItems = updated
                                            val arr = JSONArray(); updated.forEach { arr.put(it) }
                                            context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("fortune_history", arr.toString()).apply()
                                        }) { Text("Sil") }
                                    }
                                }
                            }
                        }
                    } else {
                        val item = selectedHistory!!
                        val result = item.optJSONObject("result") ?: JSONObject()
                        Text("Geçmiş falın", color = Color(0xFFFFD36A), style = MaterialTheme.typography.headlineSmall)
                        val sections = result.optJSONObject("sections")
                        if (sections != null) {
                            listOf("Geçmiş" to "past", "Şimdi" to "present", "Gelecek" to "future").forEach { (heading, key) ->
                                Card(colors = CardDefaults.cardColors(containerColor = Color(0xFF28164A)), modifier = Modifier.fillMaxWidth()) { Column(Modifier.padding(14.dp)) { Text(heading, color = Color(0xFFFFD36A), style = MaterialTheme.typography.titleMedium); Text(sections.optString(key), color = Color.White) } }
                            }
                            if (result.optString("details").isNotBlank()) Text(result.optString("details"), color = Color.White)
                        } else Text(result.optString("reading"), color = Color.White)
                        Button(onClick = { selectedHistory = null }, modifier = Modifier.fillMaxWidth()) { Text("← Fal listesine dön") }
                        OutlinedButton(onClick = {
                            val shareText = "YaPaYCiN Kahve Falı\n\n" + result.optString("reading", result.toString())
                            val send = Intent(Intent.ACTION_SEND).apply { type = "text/plain"; putExtra(Intent.EXTRA_TEXT, shareText) }
                            context.startActivity(Intent.createChooser(send, "Falını paylaş"))
                        }, modifier = Modifier.fillMaxWidth()) { Text("Falımı paylaş") }
                    }
                }
                Text("YaPaYCiN • Bir fincan, bin hikâye", color = Color(0xFFB9A7D5), style = MaterialTheme.typography.labelMedium)
            }
        }
    }
}
