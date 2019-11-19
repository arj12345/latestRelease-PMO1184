package com.gdeb.pplscpj.rest.app;

import org.glassfish.jersey.server.ResourceConfig;

public class PPLSCPJApplication extends ResourceConfig{
	public static String PPLSCPJ_EJB_JNDI = "java:global/PaperlessCPJEAR/PaperlessCPJEJB/PPLSCPJProvider" ;
	
    public PPLSCPJApplication() {
        // Define the package which contains the service classes.
        packages("com.gdeb.pplscpj.rest.services");
    }
}
