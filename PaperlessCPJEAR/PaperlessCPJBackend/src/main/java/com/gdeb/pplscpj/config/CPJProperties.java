package com.gdeb.pplscpj.config;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.InputStreamReader;
import java.util.Properties;

public class CPJProperties {
	
//	public static final String PROPS_FILE_PATH = "/weblogic/apps/path/resources/MobileERS/";
	
	public static final String PROPS_FILE_PATH = "C:\\Weblogic_v12213\\user_projects\\domains\\Paperless_CPJ\\resources\\";
	
	public static final String PROPS_FILE_NAME = "cpj.properties";

	private static String user;
	private static String pw;

//	public CPJProperties() {
//
////		if(!loadPropertiesFile()) {
////			System.out.println("ERROR:  CPJ was unable to load properties file.");
////		}
//	}

	public static String getUser() {
		return user;
	}

	public static String getPw() {
		return pw;
	}

	public static boolean loadPropertiesFile() {
		String path = PROPS_FILE_PATH + PROPS_FILE_NAME;

		try {
			FileInputStream in = new FileInputStream(path);
			Properties props = new Properties();
			props.load(in);

			if (props != null) {
				
				user = props.getProperty("cpjUser");
				pw = props.getProperty("pw");
//				getFileData(props);
			}
		} catch (Exception e) {
			System.out.println("Unable to load paintwlc.properties file at: " + path);
			return false;
		}

		return true;
	}


	/**
	 * @param props
	 */
//	private void getFileData(Properties props) {
//		this.user = props.getProperty("cpjUser");
//		this.pw = props.getProperty("pw");
//	}


}
