import { homeContent, type HomeViewState } from "../models/home.model";

export function useHomeViewModel(): HomeViewState {
  return homeContent;
}
