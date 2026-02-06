const getPost = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method: "GET"
    })
    const data = await response.json()
  return data
}

export default getPost


export const getrandomUser = async () => {
  const response = await fetch("https://randomuser.me/api/", {
    method: "GET"
  })
  const data = await response.json()
  return data
}