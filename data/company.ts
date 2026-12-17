export type AtelierMilestone = {
  year: "1994" | "2006" | "2016" | "2026";
  title: string;
  text: string;
};

export const atelierMilestones: AtelierMilestone[] = [
  {
    year: "1994",
    title: "A practice takes root",
    text: "A family atelier begins building direct relationships with linen growers and specialist spinners in northern France."
  },
  {
    year: "2006",
    title: "A wider textile language",
    text: "Long-term partnerships with the wool and silk houses of Biella bring new structures and expertise into the collection."
  },
  {
    year: "2016",
    title: "Independent mills, in good company",
    text: "Carefully selected partners in Portugal and Belgium join a network shaped by shared standards and open exchange."
  },
  {
    year: "2026",
    title: "A considered future",
    text: "The atelier continues to connect responsible material choices with designers who value lasting work."
  }
];

export const atelierLedger = [
  {
    heading: "Fibre with a provenance",
    text: "Natural and certified fibres are selected with traceable origins and mill documentation kept close to each cloth."
  },
  {
    heading: "Dye-house discipline",
    text: "We favour considered colour and work with partners able to share information about dyes and finishing processes."
  },
  {
    heading: "Evidence, not assumption",
    text: "Compliance and certification vary by material; current documentation is confirmed and supplied on request."
  }
];
