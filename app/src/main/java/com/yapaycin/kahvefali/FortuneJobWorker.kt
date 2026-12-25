package com.yapaycin.kahvefali

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters

/**
 * Compatibility stub for requests queued by older app versions.
 * Remote fortune generation is retired; all new readings run locally.
 * Keeping this class name lets WorkManager safely finish pre-upgrade requests.
 */
class FortuneJobWorker(appContext: Context, params: WorkerParameters) : CoroutineWorker(appContext, params) {
    override suspend fun doWork(): Result {
        applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .remove("fortune_active_job_id")
            .remove("fortune_active_job_token")
            .remove("fortune_active_fingerprints")
            .remove("fortune_active_job_kind")
            .putString("fortune_status", "local_only")
            .apply()
        return Result.failure()
    }

    companion object {
        const val PREFS = "yapaycin_fortune"
    }
}
