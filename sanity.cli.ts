import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./src/sanity/env";

export default defineCliConfig({
  api: { projectId, dataset },
  // Hostname del Studio hosteado: https://grupo-ark-litoral.sanity.studio
  studioHost: "grupo-ark-litoral",
  deployment: {
    appId: "nc0ncr4blikdw1lbesmc26vs",
  },
});
