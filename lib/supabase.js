import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
export const supabase = createClient("https://zbuzwyfygccejhvzehmu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpidXp3eWZ5Z2NjZWpodnplaG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMjcyNzgsImV4cCI6MjExMjYwMzI3OH0.rP3w4w99Iy4SGbK2LOs_7cChUDbXdU09f8SBb1hYoII");
export const openLespot = () => window.open("https://marotholigrinders.com","_blank");
export async function signUpWithProfile({email,password,full_name,phone,username}){
  const {data,error} = await supabase.auth.signUp({email,password});
  if(error) throw error;
  const user = data.user;
  if(user){
    const {error:e2} = await supabase.from("profiles").insert({id:user.id,username,full_name,email,phone});
    if(e2) throw e2;
  }
  return data;
}
export async function signIn(email,password){
  const {data,error} = await supabase.auth.signInWithPassword({email,password});
  if(error) throw error; return data;
}
export async function fetchProfiles(limit=50){
  const {data} = await supabase.from("profiles").select("id,username,full_name").order("created_at",{ascending:false}).limit(limit);
  return data||[];
}
export async function fetchVideos(){
  const {data} = await supabase.from("videos").select("*,profiles(username)").order("created_at",{ascending:false});
  return data||[];
}
export async function fetchLespotSongs(){
  const {data} = await supabase.from("lespot_songs").select("*").order("created_at",{ascending:false});
  return data||[];
}
export async function fetchCounts(){
  const {count:songs} = await supabase.from("lespot_songs").select("*",{count:"exact",head:true});
  const {count:videos} = await supabase.from("videos").select("*",{count:"exact",head:true});
  const {count:users} = await supabase.from("profiles").select("*",{count:"exact",head:true});
  return {songs:songs||0, videos:videos||0, users:users||0};
}
export async function uploadVideoFile(userId,file){
  const name = userId+"/"+Date.now()+"-"+file.name;
  const {error} = await supabase.storage.from("videos").upload(name,file);
  if(error) throw error;
  const {data} = supabase.storage.from("videos").getPublicUrl(name);
  return data.publicUrl;
}
export async function insertVideo(userId,title,url){
  const {error} = await supabase.from("videos").insert({user_id:userId,title,video_url:url});
  if(error) throw error;
}