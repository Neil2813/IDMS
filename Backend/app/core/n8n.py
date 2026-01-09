import httpx
from typing import Dict, Any, Optional

class N8nClient:
    def __init__(self, base_url: Optional[str] = None):
        self.base_url = base_url

    async def trigger_workflow(self, webhook_path: str, data: Dict[str, Any]):
        """
        Triggers an n8n workflow via webhook.
        :param webhook_path: The specific path of the webhook (e.g., 'my-workflow')
                             or full URL if base_url is not set.
        :param data: JSON payload to send.
        """
        url = f"{self.base_url}/{webhook_path}" if self.base_url and not webhook_path.startswith("http") else webhook_path
        
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(url, json=data)
                response.raise_for_status()
                return response.json()
            except httpx.HTTPError as e:
                print(f"Error triggering n8n workflow: {e}")
                return {"error": str(e)}

# Singleton instance or factory
n8n_client = N8nClient() # Base URL can be configured via env vars if needed
