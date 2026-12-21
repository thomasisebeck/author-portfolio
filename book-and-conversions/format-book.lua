local after_heading = false

function Header(el)
	after_heading = true
	return el
end

function Para(el)
	-- 1. Add a drop cap to the first paragraph after a heading
	if after_heading and #el.content > 0 then
		after_heading = false
		local first = el.content[1]
		if first.t == "Str" and #first.text > 0 then
			local first_char = first.text:sub(1, 1)
			local rest = first.text:sub(2)
			local dropcap = pandoc.RawInline("html", '<span class="dropcap">' .. first_char .. "</span>")
			if rest == "" then
				el.content[1] = dropcap
			else
				el.content[1] = dropcap
				table.insert(el.content, 2, pandoc.Str(rest))
			end
			return pandoc.Div({ el }, { class = "first-para" })
		end
	end

	-- 2. Add space before a standalone bold word (like QUESTIONING or HAZE)
	if #el.content == 1 and el.content[1].t == "Strong" then
		return pandoc.Div({ el }, { class = "chapter-end-word" })
	end

	return el
end
