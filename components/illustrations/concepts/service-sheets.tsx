/**
 * Plates for Block B (D-138): Service Design & Systems Thinking entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiChip, UiText } from "../system/sheet";
import { Card } from "./learning-sheets";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const serviceDesignPlate: IllustrationEntry = {
  slug: "service-design",
  title: "Service design plate",
  canvas: "sheet",
  description:
    "Three nested boxes under the heading 'Three levels of one service'. The outer box is 'Service concept', described as 'value, for whom'. Inside it, 'Service system', described as 'channels and links'. Inside that, 'Service encounter', described as 'one interaction, step by step'. A lower band, 'Designed with the people in it', has four chips: Users, Staff, Managers and Partners.",
  key: [
    { n: "1", label: "Service concept", detail: "what value the service offers, within the wider set of providers a person uses (Patrício, Fisk, Falcão e Cunha and Constantine 2011)" },
    { n: "2", label: "Service system", detail: "the channels and how people move between them; customers meet organisations through many touchpoints, which means joining up functions and partners (Lemon and Verhoef 2016)" },
    { n: "3", label: "Service encounter", detail: "a single interaction mapped step by step, frontstage and backstage, as in a service blueprint (Shostack 1982; Bitner, Ostrom and Morgan 2008)" },
    { n: "4", label: "Designed with", detail: "service designers involve users, staff and managers, and align the people in the system to the user's experience (Kimbell 2011; Yu and Sangiorgi 2018)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={204} title="Three levels of one service">
        <rect x={18} y={40} width={364} height={162} rx={8} fill="none" stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <UiText x={28} y={60} weight={600}>Service concept</UiText>
        <UiText x={372} y={60} anchor="end" tone="ink2">value, for whom</UiText>
        <rect x={40} y={78} width={320} height={114} rx={7} fill={S.sunken} stroke={S.ruleStrong} strokeWidth="1" {...hair} />
        <UiText x={50} y={98} weight={600}>Service system</UiText>
        <UiText x={350} y={98} anchor="end" tone="ink2">channels and links</UiText>
        <rect x={62} y={116} width={276} height={66} rx={6} fill={S.surface} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <UiText x={74} y={142} weight={600}>Service encounter</UiText>
        <UiText x={74} y={166} tone="ink2">one interaction, step by step</UiText>
      </Card>
      <Card x={8} y={220} w={384} h={72} title="Designed with the people in it">
        <UiChip x={18} y={250} w={84} label="Users" />
        <UiChip x={110} y={250} w={84} label="Staff" />
        <UiChip x={202} y={250} w={84} label="Managers" />
        <UiChip x={294} y={250} w={86} label="Partners" />
      </Card>
      {detail && (
        <>
          <Marker x={196} y={54} n={1} />
          <Marker x={196} y={92} n={2} />
          <Marker x={316} y={150} n={3} />
          <Marker x={372} y={234} n={4} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [serviceDesignPlate];
export default plates;
