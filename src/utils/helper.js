//for getting the user details in the dashboard and other places
export async function getUserDetails() {
  try {
    // Step 1: Get user from /me
    const meRes = await fetch("/api/auth/me", {
      method: "GET",
      credentials: "include",
    });

    const meData = await meRes.json();

    if (!meData.success) {
      throw new Error(meData.message);
    }

    // ✅ FIXED LINE
    const userId = meData.user?.userId || meData.user?._id;

    if (!userId) {
      throw new Error("User ID not found");
    }

    // Step 2: Call your get-by-id API
    const userRes = await fetch(`/api/user/${userId}`, {
      method: "GET",
      credentials: "include",
    });

    const userData = await userRes.json();

    if (!userData.success) {
      throw new Error(userData.message);
    }

    return userData.data; // { name, email }
  } catch (error) {
    console.error("Error fetching user details:", error);
    return null;
  }
}



//logout function

export async function logoutUser() {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Logout failed");
  }

  return true;
}