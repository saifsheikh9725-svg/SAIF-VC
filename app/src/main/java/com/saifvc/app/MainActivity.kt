package com.saifvc.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Brand = Color(0xFF087E68)
private val Page = Color(0xFFF7F8F7)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { SaifVcApp() }
    }
}

@Composable
fun SaifVcApp() {
    var tab by remember { mutableIntStateOf(0) }
    var search by remember { mutableStateOf("") }
    val chats = listOf(
        Chat("Aamir Khan", "Call me when you are free", "12:42", "AK", 2),
        Chat("Family Group", "You: Reached safely", "11:18", "FG", 5),
        Chat("Dinesh", "Site report sent", "Yesterday", "D", 0),
        Chat("Office Team", "Sajid: Okay, noted", "Yesterday", "OT", 8),
        Chat("Sameer", "Photo", "Monday", "S", 0)
    )
    Scaffold(
        containerColor = Page,
        topBar = {
            Column(Modifier.background(Brand)) {
                Row(Modifier.fillMaxWidth().padding(horizontal = 18.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    Text("SAIF VC", Modifier.weight(1f), color = Color.White,
                        fontSize = 25.sp, fontWeight = FontWeight.Bold)
                    IconButton(onClick = {}) { Icon(Icons.Default.CameraAlt, null, tint = Color.White) }
                    IconButton(onClick = {}) { Icon(Icons.Default.MoreVert, null, tint = Color.White) }
                }
                Row(Modifier.fillMaxWidth()) {
                    listOf("CHATS", "UPDATES", "CALLS").forEachIndexed { index, label ->
                        Column(Modifier.weight(1f).clickable { tab = index }.padding(top = 8.dp),
                            horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(label, color = Color.White, fontWeight =
                                if (tab == index) FontWeight.Bold else FontWeight.Normal)
                            Spacer(Modifier.height(10.dp))
                            if (tab == index) Box(Modifier.fillMaxWidth().height(3.dp).background(Color.White))
                        }
                    }
                }
            }
        },
        floatingActionButton = {
            FloatingActionButton(onClick = {}, containerColor = Brand, contentColor = Color.White) {
                Icon(if (tab == 2) Icons.Default.Call else Icons.Default.Chat, contentDescription = "New")
            }
        }
    ) { padding ->
        Column(Modifier.padding(padding).fillMaxSize()) {
            OutlinedTextField(
                value = search, onValueChange = { search = it },
                modifier = Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 10.dp),
                placeholder = { Text("Search") },
                leadingIcon = { Icon(Icons.Default.Search, null) },
                singleLine = true, shape = CircleShape
            )
            when (tab) {
                0 -> LazyColumn {
                    items(chats.filter { it.name.contains(search, true) || it.message.contains(search, true) }) {
                        ChatRow(it)
                    }
                }
                1 -> EmptyState("Status updates", "Your contacts' updates will appear here.")
                else -> EmptyState("Recent calls", "Your audio and video calls will appear here.")
            }
        }
    }
}

private data class Chat(val name: String, val message: String, val time: String, val initials: String, val unread: Int)

@Composable
private fun ChatRow(chat: Chat) {
    Row(Modifier.fillMaxWidth().clickable {}.padding(horizontal = 16.dp, vertical = 11.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(52.dp).background(Color(0xFFE0EEE9), CircleShape), contentAlignment = Alignment.Center) {
            Text(chat.initials, color = Brand, fontWeight = FontWeight.Bold)
        }
        Spacer(Modifier.width(13.dp))
        Column(Modifier.weight(1f)) {
            Text(chat.name, fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
            Spacer(Modifier.height(4.dp))
            Text(chat.message, color = Color(0xFF69736F), fontSize = 13.sp, maxLines = 1)
        }
        Column(horizontalAlignment = Alignment.End) {
            Text(chat.time, color = if (chat.unread > 0) Brand else Color.Gray, fontSize = 11.sp)
            if (chat.unread > 0) {
                Spacer(Modifier.height(6.dp))
                Box(Modifier.size(21.dp).background(Brand, CircleShape), contentAlignment = Alignment.Center) {
                    Text(chat.unread.toString(), color = Color.White, fontSize = 11.sp)
                }
            }
        }
    }
    HorizontalDivider(color = Color(0xFFE9ECEA), thickness = 0.7.dp, modifier = Modifier.padding(start = 81.dp))
}

@Composable
private fun EmptyState(title: String, subtitle: String) {
    Column(Modifier.fillMaxSize().padding(30.dp), verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally) {
        Icon(Icons.Default.Chat, null, tint = Brand, modifier = Modifier.size(52.dp))
        Spacer(Modifier.height(14.dp))
        Text(title, fontWeight = FontWeight.Bold, fontSize = 18.sp)
        Spacer(Modifier.height(6.dp))
        Text(subtitle, color = Color.Gray)
    }
}
