import { DEFAULT_HOUSE, HOUSE_ATTRIBUTE, HOUSE_STORAGE_KEY } from "@/constants";
import { useRootAttribute } from "./useRootAttribute";

/** The house colour scheme: Gryffindor, Slytherin, Ravenclaw or Hufflepuff. */
export function useHouse() {
  const [house, setHouse] = useRootAttribute(
    HOUSE_ATTRIBUTE,
    HOUSE_STORAGE_KEY,
    DEFAULT_HOUSE,
  );
  return { house, setHouse };
}
