package com.gdeb.pplscpj.backend.transaction;

import java.util.Map;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.ldap.ActiveDirectoryConnection;

public class GetUserProfileByBadgeTransaction extends Transaction {

    private String badge;
    private ActiveDirectoryConnection ad;
    private Map<String, String> userAttrs;

    private static final Logger log = LogManager.getLogger(GetUserProfileByBadgeTransaction.class);

    public GetUserProfileByBadgeTransaction(EntityManager em, SessionContext sc, ActiveDirectoryConnection ad, String badge) {
        super(em, sc);
        this.ad = ad;
        this.badge = badge;
    }

    @Override
    public void execute() {
        try {
            userAttrs = ad.getUserAttributes(badge);
        }  catch (Throwable e) {
            log.error(e, e);
            if (e.getMessage().contains("Error communicating with Active Directory")) {
                throw new BadRequestException("Not found user badge: " + badge);
            }
            throw new BadRequestException(e.getMessage());
        }
    }

    @Override
    public String getOutput() {
        return Chason.toString((new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(userAttrs))).generateJson());
    }

}
