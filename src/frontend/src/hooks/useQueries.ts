import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

interface SubmitInquiryParams {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  destination: string;
  numberOfTravelers: bigint;
  preferredMonth: string;
  message: string;
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: SubmitInquiryParams) => {
      if (!actor) {
        throw new Error("Actor not initialized");
      }

      await actor.submitInquiry(
        params.fullName,
        params.emailAddress,
        params.phoneNumber,
        params.destination,
        params.numberOfTravelers,
        params.preferredMonth,
        params.message,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}
