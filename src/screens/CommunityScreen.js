import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, TextInput, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { Avatar } from '../components/UI';
import { posts, messages } from '../data/mockData';

// ── Community Feed ────────────────────────────────────────────────
export function CommunityScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <Text style={styles.pageTitle}>Community</Text>
          <View style={styles.topIcons}>
            <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>🔍</Text></TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Messages')}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={posts}
          keyExtractor={i => i.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 100 }}
          ListHeaderComponent={
            <TouchableOpacity onPress={() => navigation.navigate('CreatePost')}
              style={styles.createPostBtn} activeOpacity={0.85}>
              <LinearGradient colors={['#E8C97A', '#C9A84C', '#9A7A2E']}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.createPostGrad}>
                <Text style={styles.createPostText}>＋  Create Post</Text>
              </LinearGradient>
            </TouchableOpacity>
          }
          renderItem={({ item }) => (
            <PostCard post={item} onPress={() => navigation.navigate('PostDetail', { post: item })} />
          )}
        />
      </SafeAreaView>
    </View>
  );
}

function PostCard({ post, onPress }) {
  const [liked, setLiked] = useState(false);
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.postCard}>
      <View style={styles.postHeader}>
        <Avatar uri={post.avatar} size={44} />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={styles.postAuthor}>{post.author}</Text>
            {post.verified && <Text style={{ color: colors.gold, fontSize: 12 }}>⭐</Text>}
          </View>
          <Text style={styles.postLocation}>{post.location} · {post.time}</Text>
        </View>
        <TouchableOpacity><Text style={styles.dots}>···</Text></TouchableOpacity>
      </View>

      <Text style={styles.postContent}>{post.content}</Text>

      {post.image && (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      )}

      <View style={styles.postFooter}>
        <TouchableOpacity onPress={() => setLiked(!liked)} style={styles.postAction}>
          <Text style={{ fontSize: 16, color: liked ? colors.gold : colors.textSecondary }}>♥</Text>
          <Text style={styles.postActionText}>{post.likes + (liked ? 1 : 0)}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.postAction}>
          <Text style={{ fontSize: 14, color: colors.textSecondary }}>💬</Text>
          <Text style={styles.postActionText}>{post.comments}</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity><Text style={{ fontSize: 14, color: colors.textSecondary }}>···</Text></TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

// ── Create Post ───────────────────────────────────────────────────
export function CreatePostScreen({ navigation }) {
  const [text, setText] = useState('');
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.cpHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.cpTitle}>Create Post</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.cpBody}>
            <TextInput
              placeholder="What's on your mind?"
              placeholderTextColor={colors.textMuted}
              value={text}
              onChangeText={setText}
              multiline
              style={styles.cpInput}
            />

            {/* Media placeholder */}
            <View style={styles.mediaPlaceholder}>
              <LinearGradient colors={['#1A2010', '#111808']} style={StyleSheet.absoluteFill} />
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600' }}
                style={{ width: '100%', height: '100%', opacity: 0.7 }}
              />
            </View>

            <View style={styles.cpMediaBtns}>
              <TouchableOpacity style={styles.cpMediaBtn}>
                <Text style={styles.cpMediaIcon}>🖼</Text>
                <Text style={styles.cpMediaText}>c•type</Text>
              </TouchableOpacity>
              <View style={{ flex: 1 }} />
              <TouchableOpacity style={styles.cpMediaBtn}>
                <Text style={styles.cpMediaIcon}>📷</Text>
              </TouchableOpacity>
            </View>

            {/* Previous post preview */}
            <View style={styles.prevPost}>
              <Avatar uri="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100" size={36} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <View style={{ flexDirection: 'row', gap: 4 }}>
                  <Text style={styles.prevAuthor}>Joyce Njoki</Text>
                  <Text style={styles.prevMeta}>5hr ago</Text>
                </View>
                <Text style={styles.prevLoc}>Birmingham · 5 yours ago</Text>
                <Text style={styles.prevContent}>Sounds great! What time? 🥩</Text>
                <View style={styles.postFooter}>
                  <Text style={styles.cpStatText}>♥ 32</Text>
                  <Text style={[styles.cpStatText, { marginLeft: 10 }]}>💬 10</Text>
                </View>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.postBtn} activeOpacity={0.85}>
            <LinearGradient colors={['#2A2318', '#1A1610']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.postBtnGrad}>
              <Text style={styles.postBtnText}>Post</Text>
            </LinearGradient>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

// ── Post Detail ───────────────────────────────────────────────────
export function PostDetailScreen({ route, navigation }) {
  const { post } = route.params;
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.pdHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }} />
          <TouchableOpacity><Text style={{ color: colors.textMuted, fontSize: 20 }}>···</Text></TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Post author */}
          <View style={styles.pdAuthorRow}>
            <Avatar uri={post.avatar} size={46} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                <Text style={styles.postAuthor}>{post.author}</Text>
                {post.verified && <Text style={{ color: colors.gold }}>⭐</Text>}
              </View>
              <Text style={styles.postLocation}>{post.location} · {post.time}</Text>
            </View>
          </View>

          <Text style={styles.pdTitle}>{post.content}</Text>

          {/* Main image */}
          {post.image && (
            <Image source={{ uri: post.image }} style={styles.pdImage} />
          )}

          <View style={styles.pdStats}>
            <TouchableOpacity onPress={() => setLiked(!liked)} style={styles.postAction}>
              <Text style={{ fontSize: 18, color: liked ? colors.gold : colors.textSecondary }}>♥</Text>
              <Text style={styles.postActionText}>{post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postAction}>
              <Text style={{ fontSize: 16, color: colors.textSecondary }}>💬</Text>
              <Text style={styles.postActionText}>{post.comments}</Text>
            </TouchableOpacity>
            <Text style={styles.commentsLabel}>{post.comments} Comments</Text>
          </View>

          {/* Dot indicators */}
          <View style={styles.dots2}>
            {[0, 1, 2, 3, 4].map(i => (
              <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
            ))}
          </View>

          {/* Comments */}
          {(post.commentsList || []).map(c => (
            <View key={c.id} style={styles.commentRow}>
              <Avatar uri={c.avatar} size={36} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Text style={styles.commentAuthor}>{c.author}</Text>
                  <Text style={styles.commentTime}>{c.time}</Text>
                </View>
                <Text style={styles.commentText}>{c.text}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Comment input */}
        <View style={styles.commentInput}>
          <Avatar uri={post.avatar} size={34} />
          <TextInput
            placeholder="Add a comment..."
            placeholderTextColor={colors.textMuted}
            value={comment}
            onChangeText={setComment}
            style={styles.commentField}
          />
          <TouchableOpacity><Text style={{ fontSize: 18 }}>😊</Text></TouchableOpacity>
          <TouchableOpacity style={styles.sendBtn}>
            <LinearGradient colors={['#E8C97A', '#C9A84C']} style={styles.sendGrad}>
              <Text style={styles.sendIcon}>➤</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

// ── Messages ──────────────────────────────────────────────────────
export function MessagesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.msHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Messages</Text>
          <View style={{ position: 'relative' }}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={{ fontSize: 16 }}>👤</Text>
            </TouchableOpacity>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={{ color: colors.textMuted, marginRight: 8 }}>🔍</Text>
          <TextInput placeholder="Search" placeholderTextColor={colors.textMuted}
            style={styles.searchInput} />
        </View>

        <FlatList
          data={messages}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 100 }}
          renderItem={({ item }) => <MessageRow msg={item} />}
        />
      </SafeAreaView>
    </View>
  );
}

function MessageRow({ msg }) {
  return (
    <TouchableOpacity style={styles.msgRow} activeOpacity={0.8}>
      <Avatar uri={msg.avatar} size={48} />
      <View style={styles.msgBody}>
        <View style={styles.msgTop}>
          <Text style={styles.msgName}>{msg.name}</Text>
          <Text style={styles.msgTime}>{msg.time}</Text>
        </View>
        <Text style={styles.msgPreview} numberOfLines={1}>{msg.lastMessage}</Text>
      </View>
      {msg.unread > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{msg.unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12,
  },
  pageTitle: { color: colors.gold, fontSize: 22, fontWeight: '700', fontStyle: 'italic' },
  topIcons: { flexDirection: 'row', gap: 4 },
  iconBtn: { padding: 8, backgroundColor: colors.bgCard, borderRadius: 10, borderWidth: 1, borderColor: colors.border },
  iconText: { fontSize: 16 },
  createPostBtn: { borderRadius: 12, overflow: 'hidden', marginBottom: 16 },
  createPostGrad: { paddingVertical: 14, alignItems: 'center' },
  createPostText: { color: '#1A1208', fontSize: 15, fontWeight: '700' },
  postCard: {
    backgroundColor: colors.bgCard, borderRadius: 16, borderWidth: 1,
    borderColor: colors.border, marginBottom: 12, overflow: 'hidden',
  },
  postHeader: { flexDirection: 'row', alignItems: 'center', padding: 14, paddingBottom: 10 },
  postAuthor: { color: colors.textPrimary, fontSize: 14, fontWeight: '700' },
  postLocation: { color: colors.textMuted, fontSize: 12, marginTop: 1 },
  dots: { color: colors.textMuted, fontSize: 18 },
  postContent: { color: colors.textPrimary, fontSize: 14, lineHeight: 20, paddingHorizontal: 14, marginBottom: 10 },
  postImage: { width: '100%', height: 200 },
  postFooter: { flexDirection: 'row', alignItems: 'center', padding: 14, paddingTop: 10, gap: 4 },
  postAction: { flexDirection: 'row', alignItems: 'center', gap: 4, marginRight: 6 },
  postActionText: { color: colors.textSecondary, fontSize: 13 },

  // Create Post
  cpHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  navBtnText: { color: colors.gold, fontSize: 28, lineHeight: 34 },
  cpTitle: { color: colors.gold, fontSize: 18, fontWeight: '700', fontStyle: 'italic' },
  cpBody: { flex: 1, paddingHorizontal: 14 },
  cpInput: {
    color: colors.textPrimary, fontSize: 15, backgroundColor: colors.bgCard,
    borderRadius: 12, borderWidth: 1, borderColor: colors.border,
    padding: 14, marginBottom: 12, minHeight: 80, textAlignVertical: 'top',
  },
  mediaPlaceholder: { height: 180, borderRadius: 12, overflow: 'hidden', marginBottom: 8 },
  cpMediaBtns: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cpMediaBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cpMediaIcon: { fontSize: 18, color: colors.textSecondary },
  cpMediaText: { color: colors.textMuted, fontSize: 12 },
  prevPost: {
    flexDirection: 'row', backgroundColor: colors.bgCard, borderRadius: 12,
    borderWidth: 1, borderColor: colors.border, padding: 12,
  },
  prevAuthor: { color: colors.textPrimary, fontSize: 13, fontWeight: '600' },
  prevMeta: { color: colors.textMuted, fontSize: 12 },
  prevLoc: { color: colors.textMuted, fontSize: 11, marginBottom: 4 },
  prevContent: { color: colors.textSecondary, fontSize: 13 },
  cpStatText: { color: colors.textSecondary, fontSize: 12 },
  postBtn: { margin: 14, borderRadius: 12, overflow: 'hidden' },
  postBtnGrad: { paddingVertical: 16, alignItems: 'center' },
  postBtnText: { color: colors.textPrimary, fontSize: 16, fontWeight: '600' },

  // Post detail
  pdHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  pdAuthorRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 10 },
  pdTitle: { color: colors.white, fontSize: 18, fontWeight: '700', paddingHorizontal: 16, marginBottom: 12, lineHeight: 26 },
  pdImage: { width: '100%', height: 240, marginBottom: 0 },
  pdStats: { flexDirection: 'row', alignItems: 'center', padding: 16, paddingBottom: 8 },
  commentsLabel: { marginLeft: 'auto', color: colors.textMuted, fontSize: 13 },
  dots2: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 16 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.gold, width: 24 },
  commentRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16 },
  commentAuthor: { color: colors.textPrimary, fontSize: 13, fontWeight: '600' },
  commentTime: { color: colors.textMuted, fontSize: 12 },
  commentText: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  commentInput: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: colors.bgCard, borderTopWidth: 1, borderTopColor: colors.border,
    position: 'absolute', bottom: 0, left: 0, right: 0,
  },
  commentField: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  sendBtn: { width: 34, height: 34, borderRadius: 17, overflow: 'hidden' },
  sendGrad: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sendIcon: { color: '#1A1208', fontSize: 14, fontWeight: '700' },

  // Messages
  msHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  badge: {
    position: 'absolute', top: -4, right: -4, width: 16, height: 16,
    borderRadius: 8, backgroundColor: '#E53935', alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: colors.white, fontSize: 9, fontWeight: '700' },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.bgCard, borderRadius: 12, borderWidth: 1, borderColor: colors.border,
    marginHorizontal: 14, marginBottom: 12, paddingHorizontal: 14, paddingVertical: 12,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  msgRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  msgBody: { flex: 1, marginLeft: 12 },
  msgTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  msgName: { color: colors.textPrimary, fontSize: 14, fontWeight: '600' },
  msgTime: { color: colors.textMuted, fontSize: 12 },
  msgPreview: { color: colors.textSecondary, fontSize: 13 },
  unreadBadge: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  unreadText: { color: '#1A1208', fontSize: 11, fontWeight: '700' },
});
