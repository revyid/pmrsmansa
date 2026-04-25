import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: {
    async session({ session, token }) {
      // Pass the provider's token sub (usually the Google ID) or just rely on email.
      if (session.user && token) {
        // We can expose the unique token sub here if needed
        (session.user as any).id = token.sub
      }
      return session
    }
  }
})
