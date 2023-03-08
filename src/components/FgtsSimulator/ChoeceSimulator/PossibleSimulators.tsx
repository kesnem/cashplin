import React, { useState, useCallback } from 'react';
import Simulator from '@/components/FgtsSimulator';

type PossibleSimulators =
  | 'FuncionarioPublicoAtivo'
  | 'FuncionarioPublicoAposentado'
  | 'AposentadoPensionistaINSS'
  | 'FGTS';

type Simulators = Record<PossibleSimulators, JSX.Element>;

function SimulatorFuncActive({ comeBack }) {
  const [simulatorType, setSimulatorType] =
    useState<PossibleSimulators>('FGTS');

  const [renderedSimulators] = useState<Simulators>({
    // Simulador para FuncionarioPublicoAtivo.
    FuncionarioPublicoAtivo: (
      <Simulator
        title="Funcionário público aposentado"
        description="Empréstimo para funcionário público aposentado"
        plots="44"
        rage="88"
        comeBack={comeBack}
      />
    ),

    // Simulador para FuncionarioAposentado.
    FuncionarioPublicoAposentado: (
      <Simulator
        title="Funcionário público aposentado"
        description="Empréstimo para funcionário público aposentado"
        plots="44"
        rage="88"
        comeBack={comeBack}
      />
    ),

    // Simulador para PensionistaINSS.
    AposentadoPensionistaINSS: (
      <Simulator
        title="Funcionário público aposentado"
        description="Empréstimo para funcionário público aposentado"
        plots="44"
        rage="88"
        comeBack={comeBack}
      />
    ),

    //Simulador para Antecipação do FGTS
    FGTS: (
      <Simulator
        title="Antecipação saque aniversário"
        description="Simule e veja quanto você pode liberar do seu FGTS"
        footerTitle="Qual o seu saldo?"
        currentTypeFooter={false}
        plots="44"
        rage="88"
        comeBack={comeBack}
      />
    ),
  });
  return <div>{renderedSimulators[simulatorType]}</div>;
}

export default SimulatorFuncActive;
