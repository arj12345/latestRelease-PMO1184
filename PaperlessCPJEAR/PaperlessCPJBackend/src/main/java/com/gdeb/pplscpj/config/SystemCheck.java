package com.gdeb.pplscpj.config;

public class SystemCheck {

	private static String oSystem = null;
	private static String userName;
	private static String systemProperties;

	public static String getOsName() {
		if (oSystem == null) {
			oSystem = System.getProperty("os.name");
		}

		return oSystem;
	}

	public static String getUserName() {
		if (userName == null) {
			userName = System.getProperty("user.name");
		}

		return userName;
	}

	public static void showSystemProps() {
		System.getProperties().list(System.out);
	}

	public static String getSystemProps() {
		if (systemProperties == null) {
			systemProperties = System.getProperties().toString();
		}

		return systemProperties;
	}

	public static boolean isWindows() {
		return getOsName().contains("Windows");
	}

	public static boolean isUnix() {
		return getOsName().contains("Unix");
	}

	public static boolean isLinux() {
		return getOsName().contains("Linux");
	}

}
