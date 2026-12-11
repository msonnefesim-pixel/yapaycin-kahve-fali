package com.yapaycin.kahvefali

import android.net.Uri
import android.os.Bundle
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
import coil.compose.AsyncImage

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { YaPaYCiNApp() }
    }
}

@Composable
fun YaPaYCiNApp() {
    val photos = remember { mutableStateListOf<Uri>() }
    var message by remember { mutableStateOf("Fincanının 3 veya 4 fotoğrafını yükle.") }

    val singlePicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetContent()
    ) { selected ->
        if (selected != null && photos.size < 4) {
            photos.add(selected)
            message = if (photos.size >= 3) {
                "Harika! Falını hazırlamak için hazırsın."
            } else {
                "${photos.size} fotoğraf eklendi. En az 3 fotoğraf gerekli."
            }
        } else if (photos.size >= 4) {
            message = "En fazla 4 fotoğraf ekleyebilirsin."
        }
    }

    val multiplePicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetMultipleContents()
    ) { selected ->
        val remaining = 4 - photos.size
        val additions = selected.distinct().filterNot { it in photos }.take(remaining)
        photos.addAll(additions)
        message = when {
            selected.isEmpty() -> "Fotoğraf seçilmedi."
            selected.size > remaining -> "En fazla 4 fotoğraf olabilir. Uygun olan fotoğraflar eklendi."
            photos.size >= 3 -> "Harika! Falını hazırlamak için hazırsın."
            else -> "${photos.size} fotoğraf eklendi. En az 3 fotoğraf gerekli."
        }
    }

    MaterialTheme(colorScheme = darkColorScheme(
        primary = Color(0xFFFFD36A),
        background = Color(0xFF160D2D),
        surface = Color(0xFF28164A)
    )) {
        Box(
            modifier = Modifier.fillMaxSize().background(
                Brush.verticalGradient(listOf(Color(0xFF100820), Color(0xFF32145A), Color(0xFF160D2D)))
            )
        ) {
            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(start = 22.dp, top = 22.dp, end = 22.dp, bottom = 32.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(18.dp)
            ) {
                Spacer(Modifier.height(24.dp))
                Text("🧞", style = MaterialTheme.typography.displayLarge)
                Text("YaPaYCiN", style = MaterialTheme.typography.headlineLarge, color = Color(0xFFFFD36A))
                Text("KAHVE FALI", style = MaterialTheme.typography.titleMedium, color = Color.White)
                Text("Fincanını göster, hikâyeni YaPaYCiN anlatsın!", color = Color(0xFFE7DDF8))
                Card(colors = CardDefaults.cardColors(containerColor = Color(0xFF28164A))) {
                    Column(Modifier.padding(18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(Icons.Default.AddAPhoto, contentDescription = null, tint = Color(0xFFFFD36A), modifier = Modifier.size(38.dp))
                        Spacer(Modifier.height(8.dp))
                        Text("Fincan fotoğraflarını ekle", color = Color.White, style = MaterialTheme.typography.titleLarge)
                        Text("En az 3, en fazla 4 fotoğraf", color = Color(0xFFD8C9F0))
                        Spacer(Modifier.height(14.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Button(
                                onClick = { if (photos.size < 4) singlePicker.launch("image/*") else message = "En fazla 4 fotoğraf ekleyebilirsin." },
                                modifier = Modifier.weight(1f),
                                enabled = photos.size < 4
                            ) {
                                Text("Tek tek ekle")
                            }
                            OutlinedButton(
                                onClick = { if (photos.size < 4) multiplePicker.launch("image/*") else message = "En fazla 4 fotoğraf ekleyebilirsin." },
                                modifier = Modifier.weight(1f),
                                enabled = photos.size < 4
                            ) {
                                Text("Çoklu ekle")
                            }
                        }
                        if (photos.isNotEmpty()) {
                            Text("${photos.size}/4 fotoğraf seçildi • Silmek için ✕ işaretine dokun", color = Color(0xFFD8C9F0), style = MaterialTheme.typography.bodySmall)
                            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                photos.chunked(2).forEach { photoRow ->
                                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                        photoRow.forEach { uri ->
                                            Box(modifier = Modifier.weight(1f)) {
                                                AsyncImage(
                                                    model = uri,
                                                    contentDescription = "Kahve fincanı fotoğrafı",
                                                    modifier = Modifier.fillMaxWidth().height(105.dp)
                                                )
                                                IconButton(
                                                    onClick = {
                                                        photos.remove(uri)
                                                        message = if (photos.size >= 3) {
                                                            "Fotoğraf silindi. Falını hazırlayabilirsin."
                                                        } else {
                                                            "Fotoğraf silindi. Devam etmek için en az 3 fotoğraf gerekli."
                                                        }
                                                    },
                                                    modifier = Modifier.align(Alignment.TopEnd).size(32.dp)
                                                        .background(Color(0xCC160D2D), RoundedCornerShape(50))
                                                ) {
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
                    onClick = { message = "Fotoğraflar hazır! Yapay zekâ fal motoru bir sonraki geliştirme aşamasında bağlanacak." },
                    enabled = photos.size >= 3,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Falımı hazırla")
                }
                Text("YaPaYCiN • Bir fincan, bin hikâye", color = Color(0xFFB9A7D5), style = MaterialTheme.typography.labelMedium)
            }
        }
    }
}
