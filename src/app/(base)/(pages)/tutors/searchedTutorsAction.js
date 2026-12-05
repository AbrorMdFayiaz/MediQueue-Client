"use server";

export const searchedTutorsData = async (searchCriteria = {}) => {



      const normalizeCriteria = {
      searchInput: searchCriteria.searchInput?.trim() || "",
      startDate: searchCriteria.startDate || "",
      endDate: searchCriteria.endDate || "",
    };

    const response = await fetch(`${process.env.SERVER_URL}/tutorSearch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(normalizeCriteria),
      cache: "no-store",
    });




      const data = await response.json();

  if (!response.ok) {
    return { error: data.message || "Failed to fetch tutors" };
    // throw new Error(data.message || "Failed to fetch tutors");
  }

  if (!Array.isArray(data)) {
    return { error: "Invalid tutor data received from server" };
    // throw new Error("Invalid tutor data received from server");
  }

  return data;

  }