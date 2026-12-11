package com.yapaycin.kahvefali

import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddAPhoto
import androidx.compose.material.icons.filled.AutoAwesome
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
    val picker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetMultipleContents()
    ) { selected ->
        photos.clear()
        photos.addAll(selected.take(4))
        message = when {
            selected.size > 4 -> "En fazla 4 fotoğraf seçebilirsin. İlk 4 fotoğraf eklendi."
            selected.size >= 3 -> "Harika! Falını hazırlamak için hazırsın."
            else -> "Devam etmek için en az 3 fotoğraf yükle."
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
                modifier = Modifier.fillMaxSize().padding(22.dp),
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
                        Button(onClick = { picker.launch("image/*") }) {
                            Text(if (photos.isEmpty()) "Fotoğraf seç" else "Fotoğrafları değiştir")
                        }
                        if (photos.isNotEmpty()) {
                            LazyVerticalGrid(
                                columns = GridCells.Fixed(2),
                                modifier = Modifier.heightIn(max = 230.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                items(photos) { uri ->
                                    AsyncImage(model = uri, contentDescription = "Kahve fincanı fotoğrafı",
                                        modifier = Modifier.fillMaxWidth().height(105.dp))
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
