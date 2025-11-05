import LoginForm from "@/forms/LoginForm";
import { SessionProvider } from "next-auth/react";

const page = () => {
  return (
    <SessionProvider>
      <div>
        <LoginForm />
      </div>
    </SessionProvider>
  );
};

export default page;
