package com.gdeb.pplscpj.backend.ldap;

public class ActiveDirectoryConnectionFactory {

    private static ActiveDirectoryConnection currentConnection = null;

    public static DirectoryConnection getConnection(){
        if(currentConnection != null){
            return currentConnection;
        }

        currentConnection = new ActiveDirectoryConnection();
        return currentConnection;
    }
}
