package com.gdeb.pplscpj.backend.routings;

import java.util.Arrays;

public enum OptionalP1{
    CONSUMABLE_INSERT("CONSUMABLE INSERT"),
    GRADE_A("GRADE A"),
    BUDDY_CHECK("BUDDY CHECK"),
    ROOT_KICK_CORRECTION("ROOT KICK CORRECTION"),
    INT_LAYER_INSPECTION("INT LAYER INSPECTION"),
    INT_KICK_CORRECTION("INT KICK CORRECTION"),
    FVT_KICK_CORRECTION("FVT KICK CORRECTION"),
    FINAL_PT_MT_INSP("FINAL PT MT INSP"),
    PT_MT_KICK_CORRECTED("PT MT KICK CORRECTED"),
    RTKICKCORRECTION("RT KICK CORRECTION"),
    RTKICK5XVT("RT KICK 5XVT");

    private final String routingName;

    OptionalP1(String routingName){
        this.routingName = routingName;
    }

    public String getRoutingName(){
        return routingName;
    }
    
    public static boolean includes(String routing) {
        return Arrays.stream(OptionalP1.values()).anyMatch((t) -> t.getRoutingName().equals(routing));
    }

}

