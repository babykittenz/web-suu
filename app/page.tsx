import Image from "next/image";
import Card from "@/components/Card";
import Section from "@/components/Section";
import Text from "@/components/Text";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Section type="full-width">
          <Card>
            <Text type="p" content="The Dixie L. Leavitt School of Business is accredited by The Association to Advance Collegiate Schools of Business (AACSB International)." />
          </Card>
          <Card>
            <Text type="p" content="Southern Utah University is an accredited institutional member of the National Association of Schools of Music." />
          </Card>
          <Card>
            <Text type="p" content="The baccalaureate degree in nursing at Southern Utah University is accredited by the Commission on Collegiate Nursing Education, 655 K Street NW, Suite 750, Washington DC, 20001, 202-887-6791." />
          </Card>
        </Section>
      </main>
    </div>
  );
}
