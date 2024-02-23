package com.gdeb.pplscpj.backend.ldap;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Hashtable;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.enterprise.context.ApplicationScoped;
import javax.naming.Context;
import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.Attribute;
import javax.naming.directory.Attributes;
import javax.naming.directory.InitialDirContext;
import javax.naming.directory.SearchControls;
import javax.naming.directory.SearchResult;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

@ApplicationScoped
public class ActiveDirectoryConnection implements DirectoryConnection {
    private static final String ACTIVE_DIRECTORY_PROPERTIES = "." + File.separator +
                                                              "ERS" + File.separator +
                                                              "config" + File.separator +
                                                              "active-directory.properties";

   private static final Logger logger = LogManager.getLogger(ActiveDirectoryConnection.class);


    private final String AD_URL_PROP = "active_directory.url";
    private final String AD_PORT_PROP = "active_directory.port";
    private final String AD_CNBASE_PROP = "active_directory.cnbase";
    private final String AD_USERNAME_PROP = "active_directory.username";
    private final String AD_PASSWORD_PROP = "active_directory.password";

    private String adCNBASE;
    private String adPASSWORD;
    private String adUSERNAME;
    private String adPORT;
    private String adURL;

    private Hashtable<String, String> ldapEnv;

    public ActiveDirectoryConnection() {
        StringBuilder sb = new StringBuilder();
        try {
            File adConfigFile = new File(ACTIVE_DIRECTORY_PROPERTIES);
            sb.append("Properties AP = " + adConfigFile.getAbsolutePath() + "\n");
            sb.append("Properties CP = " + adConfigFile.getCanonicalPath() + "\n");
            sb.append("Properties exists = " + adConfigFile.exists() + "\n");
            File tempFile = new File("." + File.separator + "ERS" );
            sb.append("Root AP = " + tempFile.getAbsolutePath() + "\n");
            sb.append("Root CP = " + tempFile.getCanonicalPath() + "\n");
            sb.append("Root exists = " + tempFile.exists() + "\n");
            tempFile = new File("." + File.separator + "ERS" + File.separator + "config");
            sb.append("config AP = " + tempFile.getAbsolutePath() + "\n");
            sb.append("config CP = " + tempFile.getCanonicalPath() + "\n");
            sb.append("config exists = " + tempFile.exists() + "\n");
            tempFile = new File(tempFile, "active-directory.properties");
            sb.append("active-directory.properties AP = " + tempFile.getAbsolutePath() + "\n");
            sb.append("active-directory.properties CP = " + tempFile.getCanonicalPath() + "\n");
            sb.append("active-directory.properties exists = " + tempFile.exists() + "\n");

        } catch (Exception e) {
            logger.error(sb.toString());
            throw new TopLevelException(sb.toString());
        }

        File adConfigFile = new File(ACTIVE_DIRECTORY_PROPERTIES);

        Properties prop = new Properties();

        try {
            InputStream is = new FileInputStream(adConfigFile);

            prop.load(is);
        } catch (IOException e) {
            logger.error("Unable to configure Active Directory connection.\n" + sb.toString());

            throw new TopLevelException(
                    "Unable to configure Active Directory connection.\n" + sb.toString());
        }

        adURL = (String) prop.get(AD_URL_PROP);
        adPORT = (String) prop.get(AD_PORT_PROP);
        adUSERNAME = (String) prop.get(AD_USERNAME_PROP);
        adPASSWORD = (String) prop.get(AD_PASSWORD_PROP);
        adCNBASE = (String) prop.get(AD_CNBASE_PROP);
        ldapEnv = new Hashtable<String, String>(11);
        ldapEnv.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        ldapEnv.put(Context.PROVIDER_URL, "ldap://" + adURL + ":" + adPORT);
        ldapEnv.put(Context.SECURITY_PRINCIPAL, "CN=" + adUSERNAME + ",CN=Users," + adCNBASE);
        ldapEnv.put(Context.SECURITY_CREDENTIALS, adPASSWORD);
        ldapEnv.put(Context.SECURITY_PROTOCOL, "ssl");

        InitialDirContext newADConnection = getNewADConnection();
        logger.debug("Active Directory successfully connected...");

        try {
            newADConnection.close();
        } catch (NamingException e) {
            logger.error("Unable to close connection to active directory!", e);

            throw new TopLevelException(
                    "Unable to close connection to Active Directory!");
        }
    }

    private InitialDirContext getNewADConnection() {
        InitialDirContext ldapContext;

        try {
            ldapContext = new InitialDirContext(ldapEnv);
        } catch (NamingException e) {
            logger.error("Unable to connect to active directory!", e);

            throw new TopLevelException(
                    "Unable to connect to Active Directory!");
        }

        return ldapContext;
    }

    @Override
    public Map<String, String> getUserAttributes(String badge) {

        Map<String, String> returning = new HashMap<String, String>();
        try {
            // Start searh
            logger.debug("Active Directory - Start searching");

            SearchControls searchCtls = new SearchControls();
            searchCtls.setSearchScope(SearchControls.SUBTREE_SCOPE);

            String searchFilter = "(&(employeeID=" + badge + ")(objectClass=user))";

            InitialDirContext ldapContext = getNewADConnection();

            NamingEnumeration<SearchResult> answer = ldapContext.search(adCNBASE, searchFilter, searchCtls);

            if (!answer.hasMore()) {
                return returning;
            }

            SearchResult nextElement = answer.nextElement();
            List<String> attributeToFind = new ArrayList<String>(Arrays.asList(
                    "mail",
                    "employeeID",
                    "employeeNumber",
                    "name",
                    "department",
                    "departmentNumber",
                    "telephoneNumber",
                    "givenName",
                    "sn",
                    "title",
                    "displayName",
                    "company",
                    "initials"));

            Map<String, String> keyReplacements = new HashMap();
            keyReplacements.put("company", "company");
            keyReplacements.put("telephoneNumber", "telephoneNumber");
            keyReplacements.put("department", "departmentName");
            keyReplacements.put("departmentNumber", "department");
            keyReplacements.put("mail", "email");
            keyReplacements.put("employeeID", "badgeNumber");
            keyReplacements.put("employeeNumber", "qualifiedBadgeNumber");
            keyReplacements.put("name", "shortID");
            keyReplacements.put("givenName", "firstName");
            keyReplacements.put("sn", "lastName");
            keyReplacements.put("title", "jobTitle");
            keyReplacements.put("displayName", "fullName");
            keyReplacements.put("initials", "middleInitial");

            for (String attributeToLookup : attributeToFind) {
                String keyToUse = "";
                if (keyReplacements.containsKey(attributeToLookup)) {
                    keyToUse = keyReplacements.get(attributeToLookup);
                }

                Attribute theAttribute = nextElement.getAttributes().get(attributeToLookup);

                if (theAttribute != null) {
                    try {
                        returning.put(keyToUse, (String)theAttribute.get());
                    } catch (NamingException e) {
                        logger.error("Error getting attribute.", e);
                        returning.put(keyToUse, "!!ERROR!!");
                    }
                } else {
                    returning.put(keyToUse, "!!NOT_SET!!");
                }
            }

            ldapContext.close();
        } catch (NamingException e) {
            logger.error("Error communicating with active directory!", e);

            throw new TopLevelException(
                    "Error communicating with Active Directory!");
        }
        logger.debug("Active Directory - Completed searching");
        return returning;
    }

    @Override
    public List<String> getUsersForRole(String role) {
        List<String> users = new ArrayList<String>();

        try {
            // Start search
            SearchControls searchCtls = new SearchControls();
            searchCtls.setSearchScope(SearchControls.SUBTREE_SCOPE);

            String searchFilter = "(&(objectCategory=group)(name=" + role + "))";

            InitialDirContext ldapContext = getNewADConnection();

            NamingEnumeration<SearchResult> answer = ldapContext
                    .search(adCNBASE, searchFilter, searchCtls);

            if (!answer.hasMore()) {
                return users;
            }

            SearchResult nextElement = answer.nextElement();

            Attribute memberOf = nextElement.getAttributes().get("member");
            if (memberOf != null) {
                for (int i = 0; i < memberOf.size(); i++) {
                    Attributes atts = ldapContext.getAttributes(
                            memberOf.get(i).toString(), new String[] { "CN" });
                    Attribute att = atts.get("CN");
                    String user = att.get().toString();
                    user = user.toLowerCase();
                    users.add(user);
                }
            }

            ldapContext.close();
        } catch (NamingException e) {
            logger.error("Error communicating with active directory!", e);

            throw new TopLevelException(
                    "Error communicating with Active Directory!");
        }

        return users;
    }

    @Override
    public boolean doesUserExist(String user) {
        try {
            // Start searh
            SearchControls searchCtls = new SearchControls();
            searchCtls.setSearchScope(SearchControls.SUBTREE_SCOPE);

            String searchFilter = "(&(samaccountname=" + user + ")(objectClass=user))";

            InitialDirContext ldapContext = getNewADConnection();

            NamingEnumeration<SearchResult> answer = ldapContext
                    .search(adCNBASE, searchFilter, searchCtls);

            if (!answer.hasMore()) {
                return false;
            } 

            ldapContext.close();
        } catch (NamingException e) {
            logger.error("Error communicating with active directory!", e);

            throw new TopLevelException(
                    "Error communicating with Active Directory!");
        }

        return true;
    }
}
