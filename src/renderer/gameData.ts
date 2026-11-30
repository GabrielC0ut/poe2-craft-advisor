import raw from "../../data/generated/engine-data.json";
import { GameData, type EngineData } from "../engine";

export const gameData = new GameData(raw as unknown as EngineData);
