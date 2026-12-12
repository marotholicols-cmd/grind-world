import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
export const SUPABASE_URL = "https://zbuzwyfygccejhvzehmu.supabase.co"; export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidXp3eWZ5Z2NjZWpodnplaG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMjcyNzgsImV4cCI6MjExMjYwMzI3OH0.rP3w4w99Iy4SGbK2LOs_7cChUDbXdU09f8SBb1hYoII";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export const LESPOT_URL = "https://marotholigrinders.com"; export function openLespot(){ window.open(LESPOT_URL,"_blank"); }
export async function getUser(){ const {data} = await supabase.auth.getUser(); return data.user||null; }
export async function signUpWithProfile({email,password,full_name,phone,username}){ const {data,error} = await supabase.auth.signUp({email,password}); if(error) throw error; if(data.user){ const {error:e2} = await supabase.from("profiles").insert({id:data.user.id,full_name,phone,email,username}); if(e2) throw e2; } return data; }
export async function signIn(e,p){ const {data,error} = await supabase.auth.signInWithPassword({email:e,password:p}); if(error) throw error; return data; }
export async function fetchVideos(){ const {data} = await supabase.from("videos").select("*, profiles(full_name,username)").order("created_at",{ascending:false}); return data||[]; }
export async function fetchLespotSongs(){ const {data} = await supabase.from("lespot_songs").select("*").order("created_at",{ascending:false}); return data||[]; }
export async function fetchProfiles(l=20){ const {data} = await supabase.from("profiles").select("*").order("created_at",{ascending:false}).limit(l); return data||[]; }
export async function fetchCounts(){ const a=await supabase.from("profiles").select("*",{count:"exact",head:true}); const b=await supabase.from("videos").select("*",{count:"exact",head:true}); const c=await supabase.from("lespot_songs").select("*",{count:"exact",head:true}); return {users:a.count||0,videos:b.count||0,songs:c.count||0}; }
export async function uploadVideoFile(uid,file){ if(!file.type.startsWith("video/")) throw new Error("VIDEOS ONLY"); const n=uid+"/"+Date.now()+"-"+file.name; const {error} = await supabase.storage.from("videos").upload(n,file); if(error) throw error; const {data} = supabase.storage.from("videos").getPublicUrl(n); return data.publicUrl; }
export async function insertVideo(oid,t,url){ await supabase.from("videos").insert({owner_id:oid,title:t,video_url:url}); }
