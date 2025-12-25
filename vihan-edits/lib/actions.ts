
"use server"
export async function sendMessage(formData: FormData) {
  console.log({
    to: 'editsvihan@gmail.com',
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message")
  })
}
