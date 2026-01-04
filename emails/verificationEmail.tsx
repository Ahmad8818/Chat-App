import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
} from "@react-email/components";
import * as React from "react";

export interface EmailVerificationProps {
  userName: string;
  companyName?: string;
  otp: string;
}

// const baseUrl = process.env.VERCEL_URL
//   ? `https://${process.env.VERCEL_URL}`
//   : "";

export const verificationEmail = ({
  userName,  
  companyName = "Message Box",
   otp, 
}: EmailVerificationProps) => {
  // const previewText = `Welcome to ${companyName}! Verify your email to get started.`;

  return (
    <Html>
      <Head />
      <Preview>{`Welcome to ${companyName}! Verify your email to get started.`}</Preview>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                brand: {
                  // Using a modern violet theme
                  50: "#f5f3ff",
                  100: "#ede9fe",
                  200: "#ddd6fe",
                  600: "#7c3aed", // Main action color
                  900: "#4c1d95", // Dark text color
                },
                gray: {
                  500: "#6b7280",
                  600: "#4b5563",
                },
              },
              fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
              },
            },
          },
        }}
      >
        <Body className="bg-brand-50 my-auto mx-auto font-sans px-2 py-12">
          <Container className="border border-solid border-brand-200 rounded-2xl mx-auto bg-white p-8 max-w-[480px] shadow-sm">
            
            
            {/* 2. Main Heading & Greeting */}
            <Heading className="text-brand-900 text-[26px] font-extrabold text-center p-0 my-8 mx-0 tracking-tight">
              Verify your email address
            </Heading>
            
            <Text className="text-gray-600 text-[16px] leading-[26px] text-center mb-8">
              Hi {userName}, thanks for signing up for <strong>{companyName}</strong>! We're excited to have you on board.
            </Text>
            <Text className="text-gray-600 text-[16px] leading-[26px] text-center mb-8">
              Please verify your email address to activate your account and gain full access.
            </Text>

            {/* 3. Primary Call To Action Button */}
            {/* <Section className="text-center mb-8">
              <Button
                className="bg-brand-600 rounded-lg text-white text-[16px] font-semibold no-underline text-center px-8 py-4 w-full sm:w-auto block sm:inline-block shadow-sm hover:bg-brand-700 transition-colors"
                href={verificationLink}
              >
                Verify Email Now
              </Button>
            </Section> */}

             {/* 4. Secondary Fallback (OTP Code) */}
             {/* Useful if the button link is stripped by email clients */}
            <Section className="my-10 p-6 bg-brand-50 rounded-xl border border-dashed border-brand-200 text-center">
                {/* <Text className="text-gray-500 text-[14px] font-medium uppercase tracking-wider mb-4">
                    Or enter this code manually
                </Text> */}
                <Text className="text-brand-900 text-[36px] font-mono font-bold tracking-[8px] m-0">
                    {otp}
                </Text>
            </Section>

            {/* 5. Security & Expiration */}
             <Text className="text-gray-500 text-[14px] text-center leading-[22px]">
                This link and code will expire in 24 hours. <br/>
                If you didn't sign up for {companyName}, you can safely ignore this email.
            </Text>


            <Hr className="border border-solid border-brand-100 my-8 mx-0 w-full" />

            {/* 6. Footer */}
            <Text className="text-gray-400 text-[12px]   text-center">
              © {new Date().getFullYear()} {companyName}. <br />
              123 SaaS Street, San Francisco, CA.
              <br />
              <Link href="https://example.com/privacy" className="text-brand-600 underline">Privacy</Link> &bull; <Link href="https://example.com/terms" className="text-brand-600 underline">Terms</Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

// Default export for easier importing
export default verificationEmail;