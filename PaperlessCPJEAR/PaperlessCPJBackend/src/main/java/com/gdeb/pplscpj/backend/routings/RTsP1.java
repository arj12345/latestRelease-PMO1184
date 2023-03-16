package com.gdeb.pplscpj.backend.routings;

import java.util.*;

public enum RTsP1{
    RTSHOOTER("RT SHOOTER"),
    RTVIEWER("RT VIEWER"),
    RTFILMPACKS("FILE RT FILM PACKS");
//    RTKICKCORRECTION("RT KICK CORRECTION"),
//    RTKICK5XVT("RT KICK 5XVT");

    private final String routingName;

    RTsP1(String routingName){
        this.routingName = routingName;
    }

    public String getRoutingName(){
        return routingName;
    }

    public static RTsP1 findByValue(String value) {
        return Arrays.stream(values()).filter(routingName -> routingName.getRoutingName().equalsIgnoreCase(value)).findFirst().orElseThrow(IllegalArgumentException::new);
    }

    public static boolean includes(String routing) {
        return Arrays.stream(RTsP1.values()).anyMatch((t) -> t.getRoutingName().equals(routing));
    }

}
