@ECHO OFF

set scriptsDir="C:\Users\twicks\git\paperless-cpj\PaperlessCPJEAR\PaperlessCPJDB\OracleTables"
set outputDir="."

>%outputDir%\CreateAllTablesScript.sql (
	for %%f in (%scriptsDir%\*.sql) do (
		echo @%%f
	)
)