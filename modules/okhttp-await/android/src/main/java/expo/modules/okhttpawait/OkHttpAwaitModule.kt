package expo.modules.okhttpawait

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.okhttp.await
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import okhttp3.Call
import okhttp3.Callback
import okhttp3.OkHttpClient
import okhttp3.Protocol
import okhttp3.Request
import okhttp3.Response
import okhttp3.ResponseBody.Companion.toResponseBody
import java.io.IOException

class OkHttpAwaitModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("OkHttpAwait")

    // Runs expo-modules-core's Call.await() and cancels its coroutine just before the response is delivered.
    Function("awaitCancelledCall") {
      val client = OkHttpClient.Builder()
        // Answers locally, so the repro needs no network.
        .addInterceptor { chain ->
          Response.Builder()
            .request(chain.request())
            .protocol(Protocol.HTTP_1_1)
            .code(200)
            .message("OK")
            .body("ok".toResponseBody())
            .build()
        }
        .build()
      val call = client.newCall(Request.Builder().url("https://example.com/").build())

      lateinit var job: Job
      // The same call, but the caller goes away (a screen unmounts) right as the response arrives.
      val lateCall = object : Call by call {
        override fun enqueue(responseCallback: Callback) = call.enqueue(object : Callback {
          override fun onFailure(call: Call, e: IOException) = responseCallback.onFailure(call, e)

          override fun onResponse(call: Call, response: Response) {
            job.cancel()
            responseCallback.onResponse(call, response)
          }
        })
      }

      job = CoroutineScope(Dispatchers.IO).launch(start = CoroutineStart.LAZY) { lateCall.await() }
      job.start()
      Unit
    }
  }
}
