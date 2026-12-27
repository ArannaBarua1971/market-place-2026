const url = process.env.NEXT_PUBLIC_DATABASE_URL


export const askQuestionToGemini = async (message: string) => {

    const res = await fetch(`${url}/ai/question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    });
    const data = await res.json().catch(() => null)
    return {
        ok: res.ok,
        message: data?.message,
        data: res.ok ? data?.data : [],
    }
}