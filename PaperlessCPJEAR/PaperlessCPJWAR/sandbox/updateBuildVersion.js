const {spawn} = require("child_process");
const readLine = require("readline");
const fs = require("fs");
const path = require("path");

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

const updateTypes = {
    MAJOR: 'major',
    MINOR: 'minor',
    PATCH: 'patch',
    NONE: 'none'
};

function getPackageJson( ) {

    const pkgJsonPath = path.resolve( 'package.json' );

    const packageContents = fs.readFileSync( pkgJsonPath );

    const packageJson = JSON.parse( packageContents );

    return packageJson;
}

function updateBuildVersion(updateType) {

    
    
    const packageJson = getPackageJson( );

    const packageName = packageJson.name;

    const currentVersion = packageJson.version;

    if( updateType !== updateTypes.NONE ) {

        const npmVersion = spawn('npm.cmd', ['version', `${updateType}`, '--no-git-tag-version']);

        npmVersion.stderr.on('data', (data) => {
            console.error(data.toString());
            npmVersion.exit( 1 );
            process.exit( 1 );
        });

        npmVersion.stdout.on('data', (data) => {

            const output = data.toString( );

            const newVersion = output.startsWith( 'v' ) ? output.substring( 1 ) : output;

            console.log(`\nUpdated version from ${ packageName }@${ currentVersion } to ${ packageName }@${ newVersion }`);
        });

    }
    else{
        console.log(`Version remaining at ${ packageName }@${ currentVersion }`);
    }
}


function getUpdateTypeInput() {
    let updateType = '';
    rl.question('Which type of update is it? [ major, minor, patch, or none ]\n', (type) => {
        updateType = type.toLowerCase();

        if (!Object.values(updateTypes).includes(updateType)) {
            console.log('Your selection was invalid. Please enter either major, minor, patch or none.');
            return getUpdateTypeInput();
        }
        else {
            rl.close();
            return updateBuildVersion(updateType);
        }
    });
}

getUpdateTypeInput();