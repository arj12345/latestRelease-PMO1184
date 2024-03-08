package com.gdeb.pplscpj.config;

import java.io.FileInputStream;
import java.util.Properties;

public class CPJProperties {

	public static final String PROPS_FILE_PATH = "/weblogic/apps/path/resources/MobileERS/";
	public static final String PROPS_FILE_NAME = "cpj.properties";
	
	private static String user;
	private static String pw;
	private static String mobileUser;
	private static String mobilePW;
	private static String mobileEnv;

	public static String getUser() {
		return user;
	}

	public static String getPw() {
		return pw;
	}
	
	/**
	 * @return the mobileUser
	 */
	public static String getMobileUser() {
		return mobileUser;
	}

	/**
	 * @return the mobilePW
	 */
	public static String getMobilePW() {
		return mobilePW;
	}

	/**
	 * @return the mobileEnv
	 */
	public static String getMobileEnv() {
		return mobileEnv;
	}


	public static boolean loadPropertiesFile() {

//		SystemCheck.showSystemProps();
		System.out.println("Operating System: " + SystemCheck.getOsName());
		System.out.println("Windows Machine? " + SystemCheck.isWindows());

		String path = PROPS_FILE_PATH + PROPS_FILE_NAME; // Default properties file path of actual Unix Weblogics Server

		try {

			// Working from a local windows weblogics server, switch to user's home
			// directory for properties file.
			if (SystemCheck.isWindows()) {
				path = "C:\\Users\\" + SystemCheck.getUserName() + "\\" + PROPS_FILE_NAME;
			}
			
			System.out.println("CPJ Properties File Location: " + path);

			FileInputStream in = new FileInputStream(path);
			Properties props = new Properties();
			props.load(in);

			if (props != null) {
				user = props.getProperty("cpjUser");
				pw = props.getProperty("pw");
				mobileUser = props.getProperty("mobileUser");
				mobilePW = props.getProperty("mobilePW");
				mobileEnv = props.getProperty("mobileEnv");
			}
		} catch (Exception e) {
			System.out.println("Unable to load cpj.properties file at: " + path);
			return false;
		}

		return true;
	}


}
