import { getAssetFromKV, mapRequestToAsset } from '@cloudflare/kv-asset-handler'

addEventListener('fetch', event => {
  event.respondWith(handleEvent(event))
})

async function handleEvent(event) {
  try {
    // 尝试从KV资产中获取请求的资源
    const response = await getAssetFromKV(event)
    
    // 添加CORS头
    const headers = new Headers(response.headers)
    headers.set('Access-Control-Allow-Origin', '*')
    headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  } catch (e) {
    // 处理404错误
    if (e.status === 404) {
      return new Response('Not found', { status: 404 })
    }
    
    // 处理其他错误
    return new Response('An unexpected error occurred', { status: 500 })
  }
}
