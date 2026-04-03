import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { executeQuery } from "@/db/db";
import { RowDataPacket } from "mysql2";
// nexauth wala error still fix krna hai
// Define the User interface for type safety
interface User extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }
        
        try {
          // Check if user exists
          const result = await executeQuery({
            query: "SELECT * FROM users WHERE email = ?",
            values: [credentials.email]
          });
          
          const users = result as User[];
          
          if (!users || users.length === 0) {
            throw new Error("User not found");
          }
          
          const user = users[0];
          
          // Check password
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password as string,
            user.password
          );
          
          if (!isPasswordCorrect) {
            throw new Error("Invalid password");
          }
          
          return {
            id: user.id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
          };
        } catch (error) {
          console.error('Authentication error:', error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
  session: {
    strategy: "jwt" as const,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};

// Define the handler for NextAuth
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
