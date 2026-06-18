const buildUrl = (baseUrl, path, queryParams = {}) => {
  const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  const url = new URL(`${cleanBaseUrl}${cleanPath}`);

  Object.entries(queryParams).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((item) => url.searchParams.append(key, item));
    } else if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });

  return url.toString();
};

export const get = async (
  baseUrl,
  path,
  queryParams = {},
  customHeaders = {},
) => {
  const url = buildUrl(baseUrl, path, queryParams);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...customHeaders,
      },
    });

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status} - ${response.statusText}`,
      );
    }

    return await response.json();
  } catch (error) {
    console.error("[HTTP GET Error]", error);
    throw error;
  }
};

export const post = async (
  baseUrl,
  path,
  bodyParams = {},
  customHeaders = {},
) => {
  const url = buildUrl(baseUrl, path);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...customHeaders,
      },
      body: JSON.stringify(bodyParams),
    });

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status} - ${response.statusText}`,
      );
    }

    return await response.json();
  } catch (error) {
    console.error("[HTTP POST Error]", error);
    throw error;
  }
};
