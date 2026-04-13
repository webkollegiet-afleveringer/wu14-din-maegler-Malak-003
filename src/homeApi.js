
const baseUrl = 'https://dinmaegler.onrender.com'

//HOMES
export async function getHomes(limit = 4) {
    const response = await fetch(`${baseUrl}/homes?_limit=${limit}`)
    if (!response.ok) throw new Error("Failed to fetch homes")
    return response.json()
}

export async function getAllHomes() {
    const response = await fetch(`${baseUrl}/homes`)
    if (!response.ok) throw new Error("Failed to fetch homes")
    return response.json()
}

export async function getHomeById(id) {
    const response = await fetch(`${baseUrl}/homes/${id}`)
    if (!response.ok) throw new Error("Failed to fetch home details")
    return response.json()
}


//AGENTS
export async function getAgents(limit = 3) {
    const response = await fetch(`${baseUrl}/agents?_limit=${limit}`)
    if (!response.ok) throw new Error("Failed to fetch agents")
    return response.json()
}

export async function getAllAgents() {
    const response = await fetch(`${baseUrl}/agents`)
    if (!response.ok) throw new Error("Failed to fetch agents")
    return response.json()
}

export async function getAgentById(id) {
    const response = await fetch(`${baseUrl}/agents/${id}`)
    if (!response.ok) throw new Error("Failed to fetch agent details")
    return response.json()
}




// LOGIN 
// export async function loginUser(identifier, password) {
//     const response = await fetch(`${baseUrl}/auth/local`, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ identifier, password })
//     })

//     const data = await response.json()
//     console.log("API response:", data)
//     return data
// }

// export async function getCurrentUser() {
//     const token = localStorage.getItem("token")
//     const response = await fetch(`${baseUrl}/users/me`, {
//         headers: {
//             Authorization: `Bearer ${token}`
//         }
//     })
//     return response.json()
// }


