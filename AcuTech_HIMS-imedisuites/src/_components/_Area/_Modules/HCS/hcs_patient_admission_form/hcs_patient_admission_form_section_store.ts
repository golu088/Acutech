import { hookstate, useHookstate } from "@hookstate/core";

const inintialState = hookstate({
  basic_info: { first_name: "Raja", gender: "M", phone: "" },
});

export const useRegistrationFormSection = () => {
  const state = useHookstate(inintialState);

  return {
    getBasicInfo: () => state.basic_info.value,

    setBasicInfo: (details: {
      first_name: string;
      gender: string;
      phone: string;
    }) => {
      state.basic_info.set(() => details);
    },
  };
};
