import { SEO, Simulator, Footer, Header } from "@/components";
import {
    ChooseLoan,
    Content,
    Main,
    SelectOrganization,
    Options,
    Contact,
} from "@/components/pages/home";

import { useCallback, useState } from "react";

type PossileSections =
    | "ChoseLoan"
    | "SelectOrganization"
    | "Options"
    | "Simulator";
type Sections = Record<PossileSections, JSX.Element>;

export default function Home() {
    const [sectionType, setSectionType] =
        useState<PossileSections>("ChoseLoan");

    // Retorna uma função que altera a section renderizada (Escolha o tipo de emprestimo, selecione órgão, simulador...)
    const render = useCallback(
        (section: PossileSections) => () => {
            setSectionType(section);
        },
        []
    );

    const [renderedComponent] = useState<Sections>({
        ChoseLoan: <ChooseLoan handleAdvance={render("SelectOrganization")} />,
        SelectOrganization: (
            <SelectOrganization
                comeBack={render("ChoseLoan")}
                renderOptions={render("Options")}
                renderSimulator={render("Simulator")}
            />
        ),
        Options: (
            <Options
                comeBack={render("ChoseLoan")}
                handleNextStep={render("Simulator")}
            />
        ),
        Simulator: <Simulator comeBack={render("ChoseLoan")} />,
    });

    return (
        <div>
            <SEO title="CashPlin" shouldExcludeTitleSuffix />
            <Header />
            {/* <SideButtons /> */}
            <Main />
            <div id="simule">{renderedComponent[sectionType]}</div>
            <Content />
            <Contact />
            <Footer />
        </div>
    );
}
