package com.yapaycin.kahvefali

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.work.Worker
import androidx.work.WorkerParameters

class PersonalFortuneNotificationWorker(
    appContext: Context,
    workerParams: WorkerParameters
) : Worker(appContext, workerParams) {

    override fun doWork(): Result {
        val prefs = applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val payload = prefs.getString(PENDING_PAYLOAD, null) ?: return Result.failure()

        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(applicationContext, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return Result.failure()

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Kişiye özel fal bildirimleri",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply { description = "Kişiye özel falın hazır olduğunda bildirim gönderir." }
            applicationContext.getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }

        prefs.edit().putBoolean(READY, true).apply()

        val openApp = Intent(applicationContext, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
        }
        val pendingIntent = PendingIntent.getActivity(
            applicationContext,
            4107,
            openApp,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val notification = NotificationCompat.Builder(applicationContext, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Kişiye özel falın hazır! ☕")
            .setContentText("Falını okumak için dokun. YaPaYCiN seni bekliyor.")
            .setStyle(NotificationCompat.BigTextStyle().bigText("Fotoğraflarından hazırlanan kişiye özel falın hazır. Okumak için dokun. ☕"))
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .build()

        NotificationManagerCompat.from(applicationContext).notify(NOTIFICATION_ID, notification)
        return Result.success()
    }

    companion object {
        const val PREFS = "yapaycin_personal_fortune"
        const val PENDING_PAYLOAD = "pending_payload"
        const val READY = "ready"
        const val CHANNEL_ID = "personal_fortune_ready"
        const val UNIQUE_WORK = "personal_fortune_ready_notification"
        const val NOTIFICATION_ID = 4107
    }
}
