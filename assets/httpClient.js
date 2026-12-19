const API_URL = "http://localhost:3000";

const httpGet = async (endpoint) => {
  try {
    const response = await fetch(API_URL + endpoint);

    if (!response.ok) {
      throw new Error(
        "Kunde inte hämta " + endpoint + " (status " + response.status + ")",
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

const httpPost = async (endpoint, data) => {
  try {
    const response = await fetch(API_URL + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(
        "Kunde inte spara till " +
          endpoint +
          " (status " +
          response.status +
          ")",
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

const httpPatch = async (endpoint, data) => {
  try {
    const response = await fetch(API_URL + endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(
        "Kunde inte uppdatera " +
          endpoint +
          " (status " +
          response.status +
          ")",
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

const httpDelete = async (endpoint) => {
  try {
    const response = await fetch(API_URL + endpoint, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(
        "Kunde inte ta bort " + endpoint + " (status " + response.status + ")",
      );
    }

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};
