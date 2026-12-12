import pathlib
p = pathlib.Path("index.html")
t = p.read_text(encoding="utf-8")
t = t.replace(
  'window.googleConnect=async()=>{const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin+"/index.html"}});if(error)showMsg(error.message);};',
  'window.googleConnect=async()=>{try{const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin+"/index.html"}});if(error){alert("Google is OFF in Supabase. Go to Supabase > Authentication > Providers > Enable Google. Use Email for now.");showMsg("Google OFF in Supabase - Use Email for now.");}}catch(e){alert("Google OFF - Use Email for now.");}};'
)
p.write_text(t, encoding="utf-8")
print("FIXED: Google button now shows friendly message")
