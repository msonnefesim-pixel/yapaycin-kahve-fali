package com.yapaycin.kahvefali

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import kotlinx.coroutines.delay
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class FortuneJobWorker(appContext: Context, params: WorkerParameters) : CoroutineWorker(appContext, params) {
    override suspend fun doWork(): Result {
        val jobId = inputData.getString(KEY_JOB_ID) ?: return Result.failure()
        val token = inputData.getString(KEY_TOKEN) ?: return Result.failure()
        val endpoint = "https://soft-salad-1050.msonnefesim.workers.dev/jobs/$jobId?token=$token"
        repeat(90) {
            try {
                val connection = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                    requestMethod = "GET"
                    connectTimeout = 20000
                    readTimeout = 30000
                    setRequestProperty("Cache-Control", "no-cache")
                }
                val response = connection.inputStream.bufferedReader().use { it.readText() }
                connection.disconnect()
                val json = JSONObject(response)
                when (json.optString("status")) {
                    "done" -> {
                        val result = json.optJSONObject("result") ?: JSONObject()
                        val reading = result.optString("reading")
                        val prefs = applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                        val oldHistory = try { org.json.JSONArray(prefs.getString("fortune_history", "[]")) } catch (_: Exception) { org.json.JSONArray() }
                        val history = org.json.JSONArray().put(JSONObject().put("id", jobId).put("createdAt", System.currentTimeMillis()).put("result", result))
                        for (index in 0 until minOf(oldHistory.length(), 19)) {
                            val old = oldHistory.optJSONObject(index) ?: continue
                            if (old.optString("id") != jobId) history.put(old)
                        }
                        prefs.edit()
                            .putString("fortune_history", history.toString())
                            .putString("fortune_reading", reading)
                            .putString("fortune_result", result.toString())
                            .putString("fortune_status", "done")
                            .remove("fortune_job_id").remove("fortune_job_token").apply()
                        showReadyNotification()
                        return Result.success()
                    }
                    "error" -> {
                        val message = json.optString("error", "Fal hazırlanırken bir sorun oluştu.")
                        applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                            .putString("fortune_status", "error").putString("fortune_error", message).apply()
                        return Result.failure()
                    }
                }
            } catch (_: Exception) {
                // Kısa ağ kesintilerinde kalıcı iş tekrar denenir.
            }
            delay(6000)
        }
        return Result.retry()
    }

    private fun showReadyNotification() {
        val manager = applicationContext.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            manager.createNotificationChannel(NotificationChannel(CHANNEL, "Kahve falı bildirimleri", NotificationManager.IMPORTANCE_DEFAULT))
        }
        val intent = Intent(applicationContext, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pending = PendingIntent.getActivity(applicationContext, 1001, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val notification = NotificationCompat.Builder(applicationContext, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Kahve falın hazır ☕")
            .setContentText("YaPaYCiN falını senin için tamamladı. Açıp okuyabilirsin.")
            .setContentIntent(pending)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .build()
        manager.notify(1001, notification)
    }

    companion object {
        const val KEY_JOB_ID = "job_id"
        const val KEY_TOKEN = "access_token"
        const val PREFS = "yapaycin_fortune"
        const val CHANNEL = "fortune_ready"
    }
}
