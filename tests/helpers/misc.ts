export function de(key: string): Promise<string> {
	switch (key) {
		case "on":  return Promise.resolve("An");
		case "off": return Promise.resolve("Aus");
		default:    return Promise.reject("invalid key");
	}
}


export function en(key: string): Promise<string> {
	switch (key) {
		case "on":  return Promise.resolve("On");
		case "off": return Promise.resolve("Off");
		default:    return Promise.reject("invalid key");
	}
}
