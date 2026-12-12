// lib/supabase.js - GRIND WORLD - FINAL - USERNAME ONLY
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// ===== PASTE YOUR NEW SUPABASE KEYS HERE =====
const SUPABASE_URL ="https://zbuzwyfygccejhvzehmu.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidXp3eWZ5Z2NjZWpodnplaG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMjcyNzgsImV4cCI6MjExMjYwMzI3OH0.rP3w4w99Iy4SGbK2LOs_7cChUDbXdU09f8SBb1hYoII";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export const openLespot = () => window.open("https://marotholigrinders.com", "_blank");

// ===== AUTH - USERNAME IN METADATA, TRIGGER CREATES PROFILE =====
export async function signUpWithProfile({ email, password, full_name, phone, username }) {
  const cleanUser = String(username || "").trim().replace("@", "").toLowerCase();
  if (!cleanUser) throw new Error("Username required");
  const { data, error } = await supabase.auth.signUp({
    email: String(email || "").trim(),
    password,
    options: {
      data: {
        username: cleanUser,
        full_name: full_name || "",
        phone: phone || ""
      }
    }
  });
  if (error) throw error;
  return data;
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: String(email || "").trim(),
    password
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  await supabase.auth.signOut();
}

// ===== PROFILES - USERNAME ONLY, NEVER EMAIL =====
export async function fetchProfiles(limit = 50) {
  const { data, error } = await supabase
    .from("profiles")
    .select("id,username,full_name")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) return [];
  return data || [];
}

export async function getMyProfile(userId) {
  const { data } = await supabase
    .from("profiles")
    .select("id,username,full_name")
    .eq("id", userId)
    .single();
  return data || null;
}

// ===== VIDEOS - 1 VIDEO ONLY =====
export async function fetchVideos() {
  const { data, error } = await supabase
    .from("videos")
    .select("*,profiles(username)")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data || [];
}

export async function uploadVideoFile(userId, file) {
  const safeName = String(file.name || "video.mp4").replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const name = userId + "/" + Date.now() + "-" + safeName;
  const { error } = await supabase.storage.from("videos").upload(name, file);
  if (error) throw error;
  const { data } = supabase.storage.from("videos").getPublicUrl(name);
  return data.publicUrl;
}

export async function insertVideo(userId, title, url) {
  const { error } = await supabase
    .from("videos")
    .insert({ user_id: userId, title, video_url: url });
  if (error) throw error;
}

// ===== LESPOT SONGS - LESPOT ONLY =====
export async function fetchLespotSongs() {
  const { data, error } = await supabase
    .from("lespot_songs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data || [];
}

// ===== COUNTS - REAL ONLY =====
export async function fetchCounts() {
  const { count: songs } = await supabase.from("lespot_songs").select("*", { count: "exact", head: true });
  const { count: videos } = await supabase.from("videos").select("*", { count: "exact", head: true });
  const { count: users } = await supabase.from("profiles").select("*", { count: "exact", head: true });
  const { count: messages } = await supabase.from("messages").select("*", { count: "exact", head: true });
  return {
    songs: songs || 0,
    videos: videos || 0,
    users: users || 0,
    messages: messages || 0
  };
}

// ===== POSTS - 1 UPLOAD ONLY =====
export async function fetchPosts() {
  const { data } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
  return data || [];
}

export async function uploadPostFile(userId, file) {
  const safeName = String(file.name || "post").replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const name = userId + "/" + Date.now() + "-" + safeName;
  const { error } = await supabase.storage.from("posts").upload(name, file);
  if (error) throw error;
  const { data } = supabase.storage.from("posts").getPublicUrl(name);
  return data.publicUrl;
}