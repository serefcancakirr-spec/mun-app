package com.muncantasi.app;

import android.content.Context;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.view.WindowManager;
import android.webkit.WebView;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;

/** Android WebView'da bulunmayan üç iş: yazdırma, sesli okuma ve ekranı açık tutma. Karşılığı src/lib/native.ts içinde. */
@CapacitorPlugin(name = "Device")
public class DevicePlugin extends Plugin {

    private TextToSpeech tts;
    private boolean ready;

    @PluginMethod
    public void print(PluginCall call) {
        String name = call.getString("name", "MUN");
        getActivity().runOnUiThread(() -> {
            try {
                WebView view = getBridge().getWebView();
                PrintManager manager = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                manager.print(name, view.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
                call.resolve();
            } catch (Exception e) {
                call.reject("print", e);
            }
        });
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        Locale locale = Locale.forLanguageTag(call.getString("lang", "en-GB"));
        getActivity().runOnUiThread(() -> {
            if (ready) {
                say(call, text, locale);
                return;
            }
            if (tts != null) tts.shutdown();
            tts = new TextToSpeech(getContext(), status ->
                getActivity().runOnUiThread(() -> {
                    ready = status == TextToSpeech.SUCCESS;
                    if (ready) say(call, text, locale);
                    else call.reject("speak");
                })
            );
        });
    }

    private void say(PluginCall call, String text, Locale locale) {
        int found = tts.setLanguage(locale);
        if (found == TextToSpeech.LANG_MISSING_DATA || found == TextToSpeech.LANG_NOT_SUPPORTED) {
            call.reject("language");
            return;
        }
        tts.setSpeechRate(0.9f);
        if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, new Bundle(), "mun") == TextToSpeech.SUCCESS) call.resolve();
        else call.reject("speak");
    }

    @PluginMethod
    public void awake(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) tts.shutdown();
        tts = null;
        ready = false;
    }
}
