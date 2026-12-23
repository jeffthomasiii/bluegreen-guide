package org.justathoughtblog.bluegreenguide;
import android.content.Intent;
import android.net.Uri;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
@CapacitorPlugin(name="BGGNavigation")
public class NavigationPlugin extends Plugin {
 @PluginMethod public void open(PluginCall call) {
  Double lat=call.getDouble("lat"), lng=call.getDouble("lng");
  if(lat==null || lng==null || !Double.isFinite(lat) || !Double.isFinite(lng) || Math.abs(lat)>90 || Math.abs(lng)>180){call.reject("Invalid destination");return;}
  String coords=lat+","+lng;
  Intent intent=new Intent(Intent.ACTION_VIEW,Uri.parse("geo:0,0?q="+coords));
  try { getActivity().startActivity(intent); call.resolve(); }
  catch(android.content.ActivityNotFoundException e){
   try { getActivity().startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("https://www.google.com/maps/dir/?api=1&destination="+Uri.encode(coords)))); call.resolve(); }
   catch(Exception failure){call.reject("No compatible maps application");}
  }
 }
 @PluginMethod public void share(PluginCall call) {
  Intent intent = new Intent(Intent.ACTION_SEND);
  intent.setType("text/plain");
  intent.putExtra(Intent.EXTRA_TEXT, call.getString("text",""));
  try { getActivity().startActivity(Intent.createChooser(intent, "Share place")); call.resolve(); }
  catch(Exception e){call.reject("Sharing unavailable");}
 }
 @PluginMethod public void external(PluginCall call){
  String url=call.getString("url","");
  Uri uri=Uri.parse(url);
  if(!"https".equals(uri.getScheme()) && !"http".equals(uri.getScheme())){call.reject("Unsupported URL");return;}
  try{getActivity().startActivity(new Intent(Intent.ACTION_VIEW,uri));call.resolve();}catch(Exception e){call.reject("No browser available");}
 }
}
