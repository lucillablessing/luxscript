import { describe, it }        from "node:test";
import { assertInvalidSetting,
         assertValidSetting }  from "../asserts.ts";



describe("the luxscript settings object", () => {
	const validBooleans = [
		false,
		true,
	] as const;
	const invalidBooleans = [
		"false",
		"true",
		0,
		1,
		() => false,
		() => true,
	] as const;
	const validIndentationStrings = [
		"",
		"\t",
		" ",
		"  ",
		"   ",
		"    ",
	] as const;
	const invalidIndentationStrings = [
		"~",
		"\n",
		"\r",
		"  \t",
		"\t\t",
	] as const;
	const validNewlineStrings = [
		"",
		"\n",
		"\r",
		"\r\n",
	] as const;
	const invalidNewlineStrings = [
		"~",
		" ",
		"\t",
		"\n\r",
		"\n\n",
	] as const;
	const validDocumentModes = [
		"html",
		"text",
	] as const;
	const invalidDocumentModes = [
		"xml",
		"json",
		"raw",
		"binary",
		false,
		true,
	] as const;
	const validTrailingSlashModes = [
		"compact",
		"comfortable",
		"spacious",
	] as const;
	const invalidTrailingSlashModes = [
		"nonexistent",
		"weird",
		"",
		false,
		true,
	] as const;
	const validAdditionalEscapes = [
		{},
		{ ">": "&gt;" },
		{ ">": "&FakeNamedReferenceButWeDontCheckThose;" },
		{ "'": "&apos;" },
		{ ">": "&gt;", "'": "&apos;" },
		{ ">": "&#62;" },
		{ "'": "&#39;" },
		{ "'": "&#039;" },
		{ ">": "&#x3e;" },
		{ ">": "&#x3E;" },
		{ ">": "&#X3e;" },
		{ ">": "&#X3E;" },
		{ ">": "&#x03e;" },
		{ ">": "&#62;", "'": "&apos;" },
		{ ">": "&#x3e;", "'": "&apos;" },
		{ ">": "&#62;", "'": "&#x27;" },
		{ "💩": "&poopemoji;" },
		{ "💩": "&#x1f4a9;" },
	] as const;
	const invalidAdditionalEscapes = [
		{ ">": "" },
		{ ">": "gt" },
		{ ">": "&gt" },
		{ ">": "gt;" },
		{ ">": false },
		{ ">": true },
		{ ">": "&;" },
		{ ">": "&malformed-reference;" },
		{ ">": "&gt;&gt;" },
		{ ">": "&$62;" },
		{ ">": "&#61;" },
		{ ">": 62 },
		{ ">": 0x3e },
		{ ">": "&#62NonNumeric;" },
		{ "'": "&#999999;" },
		{ ">": "&#x3f;" },
		{ ">": "&#0x3e;" },
		{ ">": "&#x3g;" },
		{ ">": "&#x7fff;" },
		{ ">": "&gt;", "'": "&#x28;" },
		{ "<": "&lt;" },
		{ "<": "&notlt;" },
		{ "<": "&#60;" },
		{ "<": "&#61;" },
		{ "\"": "&quot;" },
		{ "&": "&amp;" },
		{ "": "&emptystring;" },
		{ ">>": "&gtgt;" },
		{ "\r\n": "&crlf;" },
		{ "\uDC00\uD800": "&falsesurrogates;" },
	] as const;

	it("validates `additionalEscapes`", async t => {
		const key = "additionalEscapes";
		await Promise.all([
			...validAdditionalEscapes.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidAdditionalEscapes.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `allCapsDoctype`", async t => {
		const key = "allCapsDoctype";
		await Promise.all([
			...validBooleans.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidBooleans.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `documentMode`", async t => {
		const key = "documentMode";
		await Promise.all([
			...validDocumentModes.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidDocumentModes.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `finalNewline`", async t => {
		const key = "finalNewline";
		await Promise.all([
			...validBooleans.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidBooleans.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `htmlVoidTrailingSlash`", async t => {
		const key = "htmlVoidTrailingSlash";
		await Promise.all([
			...validBooleans.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidBooleans.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `indentationString`", async t => {
		const key = "indentationString";
		await Promise.all([
			...validIndentationStrings.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidIndentationStrings.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `indentHtmlTag`", async t => {
		const key = "indentHtmlTag";
		await Promise.all([
			...validBooleans.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidBooleans.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `newlineString`", async t => {
		const key = "newlineString";
		await Promise.all([
			...validNewlineStrings.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidNewlineStrings.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `trailingSlash`", async t => {
		const key = "trailingSlash";
		await Promise.all([
			...validTrailingSlashModes.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidTrailingSlashModes.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});

	it("validates `xmlEmptyElementsVoid`", async t => {
		const key = "xmlEmptyElementsVoid";
		await Promise.all([
			...validBooleans.map(it => t.test(
				`accepts ${JSON.stringify(it)}`,
				async () => {
					await assertValidSetting(key, it);
				},
			)),
			...invalidBooleans.map(it => t.test(
				`rejects ${JSON.stringify(it)}`,
				async () => {
					// @ts-expect-error
					await assertInvalidSetting(key, it);
				},
			)),
		]);
	});
});
