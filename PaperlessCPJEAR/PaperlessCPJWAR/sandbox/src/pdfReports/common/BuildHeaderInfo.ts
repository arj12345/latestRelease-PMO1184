import {HeaderInfo} from "../../model";
import {ErsInfo} from "../../model/ers/ersDetails";

interface BaseHeaderFields {
    xref: string,
    hull: string,
    drawing: string,
    rev: string,
    jointNum: string
}

export function buildSequenceHeaderInfo(
    base: BaseHeaderFields,
    sequenceInfo: ErsInfo,
    currentSequence: string
): HeaderInfo {
    return {
        ...base,
        sequence: currentSequence,
        //er1: sequenceInfo.er1 || "ERH415-2005A110",
        //er2: sequenceInfo.er2 || "ERH415-2005A110",
        er1: "ERH415-2005A110",
        er2: "ERH415-2005A110",
        er3: sequenceInfo.er3 || "ERH415-2005A110",
        er4: sequenceInfo.er4 || "ERH415-2005A110",
        part1: sequenceInfo.part1 || "",
        part2: sequenceInfo.part2 || "",
        vtroot: sequenceInfo.vtroot || "",
        mtroot: sequenceInfo.mtroot || "",
        ptroot: sequenceInfo.ptroot || "",
        fiveXroot: sequenceInfo.fiveXroot || "",
        intermediate: sequenceInfo.intermediate || "",
        vtfinal: sequenceInfo.vtfinal || "",
        mtfinal: sequenceInfo.mtfinal || "",
        ptfinal: sequenceInfo.ptfinal || "",
        fiveXfinal: sequenceInfo.fiveXfinal || "",
    };
}

export function buildXrefOnlyHeaderInfo(base: BaseHeaderFields): HeaderInfo {
    return {
        ...base,
        sequence: "",
        er1: "", er2: "", er3: "", er4: "",
        part1: "",
        part2: "",
        vtroot: "", mtroot: "", ptroot: "", fiveXroot: "",
        intermediate: "",
        vtfinal: "", mtfinal: "", ptfinal: "", fiveXfinal: "",
    };
}