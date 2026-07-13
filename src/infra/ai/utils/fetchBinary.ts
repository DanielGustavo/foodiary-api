export async function fetchBinary(url: string) {
  const response = await fetch(url, { method: 'get' });

  return response.blob();
}
