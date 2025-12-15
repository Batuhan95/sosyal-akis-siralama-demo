import HomeClient from "@/components/HomeClient";

type PageProps = {
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default function Page(_props: PageProps) {
  return <HomeClient initialUserId="u1" />;
}


