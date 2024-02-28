package com.gdeb.pplscpj.backend.ldap;

import java.util.List;
import java.util.Map;

public interface DirectoryConnection {

    List<String> getUsersForRole(String role);
    Map<String, String> getUserAttributes(String username);
    boolean doesUserExist(String user);
}

