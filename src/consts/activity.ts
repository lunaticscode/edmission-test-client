export const ACTIVITY_BUILDER_STEPS = {
  TWO: [
    { step: "2-1", index: 0, title: "Name", desc: "Write activity name." },
    {
      step: "2-2",
      index: 1,
      title: "Category",
      desc: "Choose activity category.",
    },

    { step: "2-3", index: 2, title: "Description", desc: "Describe activity." },
    {
      step: "2-4",
      index: 3,
      title: "Tier",
      desc: "Choose activity tier.",
    },
    {
      step: "2-5",
      index: 4,
      title: "Hours Per Week",
      desc: "Choose hours per week.",
    },
    {
      step: "2-6",
      index: 5,
      title: "Leadership Position",
      desc: "Check Leadership position.",
    },
  ],
  THREE: [
    {
      step: "3-1",
      index: 6,
      title: "Review",
      desc: "Arrange by importance and impact.",
    },
  ],
};

export const ACTIVITY_STEPS = [
  ...ACTIVITY_BUILDER_STEPS["TWO"].map(({ step, index }) => ({ step, index })),
  ...ACTIVITY_BUILDER_STEPS["THREE"].map(({ step, index }) => ({
    step,
    index,
  })),
];
